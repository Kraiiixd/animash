// Semua akses data ke MySQL (dipakai route & service)
const db = require('./db')
const defaults = require('./defaults')

const DAY_MS = 24 * 60 * 60 * 1000
const SESSION_TTL_MS = 7 * DAY_MS
const todayUtc = () => new Date().toISOString().slice(0, 10)

// Batas LIMIT/OFFSET harus angka bulat (MySQL menolak string)
const lim = (v, def) => {
    const n = parseInt(v, 10)
    return Number.isFinite(n) && n >= 0 ? n : def
}

/* ==================== USERS ==================== */

async function createUser(username, passwordHash, email) {
    const { insertId } = await db.q(
        'INSERT INTO users (username, password_hash, email) VALUES (?, ?, ?)',
        [username, passwordHash, normEmail(email)]
    )
    return findUserById(insertId)
}

// Email selalu disimpan huruf kecil & tanpa spasi supaya pencocokan
// (penautan akun lama, bootstrap OWNER_EMAIL) tidak peka huruf besar/kecil.
function normEmail(email) {
    const e = String(email || '').trim().toLowerCase()
    return e || null
}

// User dari login Google: tanpa password (password_hash kosong)
async function createGoogleUser({ username, googleId, email, avatarUrl }) {
    const { insertId } = await db.q(
        'INSERT INTO users (username, password_hash, google_id, email, avatar_url) VALUES (?, ?, ?, ?, ?)',
        [username, '', googleId, normEmail(email), avatarUrl || null]
    )
    return findUserById(insertId)
}

async function findUserByGoogleId(googleId) {
    const { rows } = await db.q('SELECT * FROM users WHERE google_id = ?', [googleId])
    return rows[0] || null
}

// Cari akun berdasarkan email (case-insensitive). Dipakai untuk menemukan
// akun LAMA (daftar pakai username/password) yang emailnya sama dengan akun Google.
async function findUserByEmail(email) {
    const e = normEmail(email)
    if (!e) return null
    const { rows } = await db.q('SELECT * FROM users WHERE LOWER(email) = ? ORDER BY id ASC LIMIT 1', [e])
    return rows[0] || null
}

// Tautkan identitas Google ke akun yang sudah ada. Data lama (EXP, riwayat,
// bookmark, komentar, role) tidak disentuh; email & avatar hanya diisi bila kosong.
async function linkGoogleAccount(userId, { googleId, email, avatarUrl }) {
    await db.q(
        `UPDATE users SET google_id = ?,
            email = COALESCE(email, ?),
            avatar_url = COALESCE(avatar_url, ?)
         WHERE id = ?`,
        [googleId, normEmail(email), avatarUrl || null, userId]
    )
    return findUserById(userId)
}

async function setUserEmail(userId, email) {
    await db.q('UPDATE users SET email = ? WHERE id = ?', [normEmail(email), userId])
}

// Login Google berikutnya bisa memperbarui avatar yang basi
async function updateGoogleProfile(userId, avatarUrl) {
    await db.q('UPDATE users SET avatar_url = ? WHERE id = ?', [avatarUrl, userId])
}

async function findUserByName(username) {
    const { rows } = await db.q('SELECT * FROM users WHERE username = ?', [String(username).toLowerCase()])
    return rows[0] || null
}

async function findUserById(id) {
    const { rows } = await db.q('SELECT * FROM users WHERE id = ?', [id])
    return rows[0] || null
}

function escapeLike(s) {
    return String(s).replace(/[%_\\]/g, '')
}

async function listUsers(search, limit, offset) {
    const pattern = '%' + escapeLike(search || '').toLowerCase() + '%'
    const { rows } = await db.q(
        "SELECT id, username, email, google_id, role, xp, is_banned, created_at, last_seen_at FROM users WHERE username LIKE ? OR LOWER(COALESCE(email, '')) LIKE ? ORDER BY id DESC LIMIT ? OFFSET ?",
        [pattern, pattern, lim(limit, 50), lim(offset, 0)]
    )
    return rows
}

async function countUsers(search) {
    if (search) {
        const pattern = '%' + escapeLike(search).toLowerCase() + '%'
        const { rows } = await db.q("SELECT COUNT(*) AS c FROM users WHERE username LIKE ? OR LOWER(COALESCE(email, '')) LIKE ?", [pattern, pattern])
        return rows[0].c
    }
    const { rows } = await db.q('SELECT COUNT(*) AS c FROM users')
    return rows[0].c
}

// delta boleh negatif; xp tidak pernah < 0. Return xp terbaru.
async function addXp(userId, delta) {
    await db.q('UPDATE users SET xp = GREATEST(0, xp + ?) WHERE id = ?', [delta, userId])
    const { rows } = await db.q('SELECT xp FROM users WHERE id = ?', [userId])
    return rows[0] ? rows[0].xp : null
}

async function setBanned(userId, banned) {
    await db.q('UPDATE users SET is_banned = ? WHERE id = ?', [!!banned, userId])
    if (banned) await db.q("DELETE FROM sessions WHERE kind = 'user' AND ref_id = ?", [userId])
}

async function touchUser(userId) {
    await db.q('UPDATE users SET last_seen_at = UTC_TIMESTAMP(3) WHERE id = ?', [userId])
}

async function setUserRole(userId, role) {
    await db.q('UPDATE users SET role = ? WHERE id = ?', [role, userId])
}

async function countOwners() {
    const { rows } = await db.q("SELECT COUNT(*) AS c FROM users WHERE role = 'owner'")
    return rows[0].c
}

/* ==================== VIP ==================== */

// VIP aktif bila flag permanen true ATAU vip_until masih di masa depan
function isVip(u) {
    if (!u) return false
    if (u.vip === true) return true
    if (u.vip_until && new Date(u.vip_until).getTime() > Date.now()) return true
    return false
}

async function setVipPermanent(userId, on) {
    await db.q('UPDATE users SET vip = ? WHERE id = ?', [!!on, userId])
}

// Grant VIP temporer N hari — MENUMPUK bila vip_until masih aktif
async function grantVipDays(userId, days) {
    const u = await findUserById(userId)
    if (!u) return null
    const base = u.vip_until && new Date(u.vip_until).getTime() > Date.now() ? new Date(u.vip_until) : new Date()
    const until = new Date(base.getTime() + days * 24 * 60 * 60 * 1000)
    await db.q('UPDATE users SET vip_until = ? WHERE id = ?', [until, userId])
    return until
}

async function revokeVip(userId) {
    await db.q('UPDATE users SET vip = 0, vip_until = NULL WHERE id = ?', [userId])
}

async function listActiveVips(limit) {
    const { rows } = await db.q(
        'SELECT id, username, avatar_url, role, vip, vip_until FROM users WHERE vip = 1 OR vip_until > ? ORDER BY vip DESC, (vip_until IS NULL) ASC, vip_until DESC LIMIT ?',
        [new Date(), lim(limit, 100)]
    )
    return rows
}

/* ---------- Permintaan VIP (donasi → approve admin) ---------- */

async function createVipRequest(userId, via, proof) {
    const { insertId } = await db.q(
        'INSERT INTO vip_requests (user_id, via, proof) VALUES (?, ?, ?)',
        [userId, via, proof]
    )
    const { rows } = await db.q('SELECT id, created_at FROM vip_requests WHERE id = ?', [insertId])
    return rows[0]
}

async function pendingVipRequest(userId) {
    const { rows } = await db.q(
        "SELECT * FROM vip_requests WHERE user_id = ? AND status = 'pending' ORDER BY id DESC LIMIT 1",
        [userId]
    )
    return rows[0] || null
}

async function listVipRequests() {
    const { rows } = await db.q(
        `SELECT r.*, u.username, u.avatar_url
         FROM vip_requests r JOIN users u ON u.id = r.user_id
         ORDER BY CASE r.status WHEN 'pending' THEN 0 ELSE 1 END, r.id DESC LIMIT 100`
    )
    return rows
}

async function findVipRequest(id) {
    const { rows } = await db.q('SELECT * FROM vip_requests WHERE id = ?', [id])
    return rows[0] || null
}

async function setVipRequestStatus(id, status, byId) {
    await db.q(
        'UPDATE vip_requests SET status = ?, processed_by = ?, processed_at = UTC_TIMESTAMP(3) WHERE id = ?',
        [status, byId || null, id]
    )
}

/* ==================== KOMENTAR ==================== */

async function addComment(userId, animeId, epsId, body) {
    const { insertId } = await db.q(
        'INSERT INTO comments (user_id, anime_id, eps_id, body) VALUES (?, ?, ?, ?)',
        [userId, animeId, epsId, body]
    )
    const { rows } = await db.q('SELECT id, created_at FROM comments WHERE id = ?', [insertId])
    return rows[0]
}

async function listComments(animeId, epsId, limit) {
    const { rows } = await db.q(
        `SELECT c.id, c.body, c.created_at, u.id AS user_id, u.username, u.avatar_url, u.role, u.xp, u.vip, u.vip_until
         FROM comments c JOIN users u ON u.id = c.user_id
         WHERE c.anime_id = ? AND c.eps_id = ?
         ORDER BY c.id DESC LIMIT ?`,
        [animeId, epsId, lim(limit, 50)]
    )
    return rows
}

async function countComments(animeId, epsId) {
    const { rows } = await db.q('SELECT COUNT(*) AS c FROM comments WHERE anime_id = ? AND eps_id = ?', [animeId, epsId])
    return rows[0].c
}

async function findComment(id) {
    const { rows } = await db.q('SELECT * FROM comments WHERE id = ?', [id])
    return rows[0] || null
}

async function deleteComment(id) {
    await db.q('DELETE FROM comments WHERE id = ?', [id])
}

async function lastCommentAt(userId) {
    const { rows } = await db.q('SELECT created_at FROM comments WHERE user_id = ? ORDER BY id DESC LIMIT 1', [userId])
    return rows[0] ? rows[0].created_at : null
}

/* ==================== CHAT GLOBAL ==================== */

const CHAT_KEEP = 500 // tabel dipangkas: simpan 500 pesan terbaru

async function addChatMessage(userId, body) {
    const { insertId } = await db.q('INSERT INTO chat_messages (user_id, body) VALUES (?, ?)', [userId, body])
    const { rows } = await db.q('SELECT id, created_at FROM chat_messages WHERE id = ?', [insertId])
    // Pangkas sesekali saja (2% peluang) biar tidak berat tiap kirim pesan
    if (Math.random() < 0.02) pruneChat().catch(() => {})
    return rows[0]
}

async function pruneChat() {
    const { rows } = await db.q('SELECT id FROM chat_messages ORDER BY id DESC LIMIT 1 OFFSET ?', [CHAT_KEEP - 1])
    if (rows.length) await db.q('DELETE FROM chat_messages WHERE id <= ?', [rows[0].id])
}

// Pesan + info pengirim (username/role/xp untuk badge). afterId > 0 -> hanya pesan baru (polling).
async function listChat(limit, afterId) {
    const params = []
    let where = ''
    if (afterId) { where = 'WHERE c.id > ?'; params.push(afterId) }
    params.push(lim(limit, 50))
    const { rows } = await db.q(
        `SELECT c.id, c.body, c.created_at, u.id AS user_id, u.username, u.avatar_url, u.role, u.xp, u.vip, u.vip_until
         FROM chat_messages c JOIN users u ON u.id = c.user_id
         ${where} ORDER BY c.id ASC LIMIT ?`,
        params
    )
    return rows
}

async function findChatMessage(id) {
    const { rows } = await db.q('SELECT * FROM chat_messages WHERE id = ?', [id])
    return rows[0] || null
}

async function deleteChatMessage(id) {
    await db.q('DELETE FROM chat_messages WHERE id = ?', [id])
}

async function lastChatAt(userId) {
    const { rows } = await db.q('SELECT created_at FROM chat_messages WHERE user_id = ? ORDER BY id DESC LIMIT 1', [userId])
    return rows[0] ? rows[0].created_at : null
}

/* ==================== EPISODE DITONTON ==================== */

// Idempoten: nonton ulang episode yang sama tidak menambah baris baru
async function markWatchedDb(userId, animeId, epsId) {
    await db.q(
        'INSERT IGNORE INTO watched_episodes (user_id, anime_id, eps_id) VALUES (?, ?, ?)',
        [userId, animeId, epsId]
    )
}

async function watchedForAnime(userId, animeId) {
    const { rows } = await db.q(
        'SELECT eps_id FROM watched_episodes WHERE user_id = ? AND anime_id = ?',
        [userId, animeId]
    )
    return rows.map(r => r.eps_id)
}

/* ==================== LEADERBOARD ==================== */

async function topAllTime(limit) {
    const { rows } = await db.q(
        'SELECT id, username, avatar_url, role, vip, vip_until, xp AS amount FROM users WHERE is_banned = 0 ORDER BY xp DESC, id ASC LIMIT ?',
        [lim(limit, 50)]
    )
    return rows
}

// Peringkat berdasarkan total EXP event sejak tanggal tertentu (UTC).
// Penyesuaian admin (admin_adjust) & nilai negatif tidak dihitung biar adil.
async function topSince(day, limit) {
    const { rows } = await db.q(
        `SELECT u.id, u.username, u.avatar_url, u.role, u.vip, u.vip_until, CAST(SUM(e.amount) AS SIGNED) AS amount
         FROM xp_events e JOIN users u ON u.id = e.user_id
         WHERE e.day >= ? AND e.amount > 0 AND e.event_key <> 'admin_adjust' AND u.is_banned = 0
         GROUP BY u.id, u.username, u.avatar_url, u.role, u.vip, u.vip_until
         ORDER BY amount DESC, u.id ASC LIMIT ?`,
        [day, lim(limit, 50)]
    )
    return rows
}

async function myRankAll(xp) {
    const { rows } = await db.q('SELECT COUNT(*) + 1 AS r FROM users WHERE is_banned = 0 AND xp > ?', [xp])
    return rows[0].r
}

async function mySumSince(userId, day) {
    const { rows } = await db.q(
        "SELECT CAST(COALESCE(SUM(amount), 0) AS SIGNED) AS s FROM xp_events WHERE user_id = ? AND day >= ? AND amount > 0 AND event_key <> 'admin_adjust'",
        [userId, day]
    )
    return rows[0].s
}

async function myRankSince(day, mySum) {
    const { rows } = await db.q(
        `SELECT COUNT(*) + 1 AS r FROM (
            SELECT e.user_id, SUM(e.amount) AS s
            FROM xp_events e JOIN users u ON u.id = e.user_id
            WHERE e.day >= ? AND e.amount > 0 AND e.event_key <> 'admin_adjust' AND u.is_banned = 0
            GROUP BY e.user_id
        ) t WHERE t.s > ?`,
        [day, mySum]
    )
    return rows[0].r
}

/* ==================== SESSIONS ==================== */

async function createSession(kind, refId) {
    const { randomToken } = require('./cryptoUtil')
    const token = randomToken()
    const expires = new Date(Date.now() + SESSION_TTL_MS)
    await db.q(
        'INSERT INTO sessions (token, kind, ref_id, expires_at) VALUES (?, ?, ?, ?)',
        [token, kind, refId, expires]
    )
    return { token, expires }
}

async function findSession(token, kind) {
    const { rows } = await db.q('SELECT * FROM sessions WHERE token = ? AND kind = ?', [token, kind])
    const s = rows[0]
    if (!s) return null
    if (new Date(s.expires_at).getTime() < Date.now()) {
        await deleteSession(s.token)
        return null
    }
    return s
}

async function deleteSession(token) {
    await db.q('DELETE FROM sessions WHERE token = ?', [token])
}

/* ==================== XP EVENTS ==================== */

async function addXpEvent(userId, eventKey, amount, label, uniq, day) {
    await db.q(
        'INSERT INTO xp_events (user_id, event_key, amount, label, uniq, day) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, eventKey, amount, label, uniq || null, day || todayUtc()]
    )
}

async function countEventToday(userId, eventKey) {
    const { rows } = await db.q(
        'SELECT COUNT(*) AS c FROM xp_events WHERE user_id = ? AND event_key = ? AND day = ?',
        [userId, eventKey, todayUtc()]
    )
    return rows[0].c
}

async function existsUniqToday(userId, eventKey, uniq) {
    const { rows } = await db.q(
        'SELECT 1 FROM xp_events WHERE user_id = ? AND event_key = ? AND uniq = ? AND day = ? LIMIT 1',
        [userId, eventKey, uniq, todayUtc()]
    )
    return rows.length > 0
}

async function recentXpEvents(userId, limit) {
    const { rows } = await db.q(
        'SELECT event_key, amount, label, day, created_at FROM xp_events WHERE user_id = ? ORDER BY id DESC LIMIT ?',
        [userId, lim(limit, 20)]
    )
    return rows
}

async function dailyActiveUsers() {
    const { rows } = await db.q('SELECT COUNT(DISTINCT user_id) AS c FROM xp_events WHERE day = ?', [todayUtc()])
    return rows[0].c
}

/* ==================== STATISTIK DASHBOARD ==================== */

async function stats() {
    const [total, sum, dau, baru, bans] = await Promise.all([
        db.q('SELECT COUNT(*) AS c FROM users'),
        db.q('SELECT COALESCE(SUM(xp), 0) AS s, COALESCE(AVG(xp), 0) AS a FROM users'),
        dailyActiveUsers(),
        db.q('SELECT COUNT(*) AS c FROM users WHERE created_at >= ?', [new Date(todayUtc() + 'T00:00:00Z')]),
        db.q('SELECT COUNT(*) AS c FROM users WHERE is_banned = 1')
    ])
    return {
        totalUsers: total.rows[0].c,
        totalXp: Number(sum.rows[0].s),
        avgXp: Math.round(Number(sum.rows[0].a)),
        activeToday: dau,
        newToday: baru.rows[0].c,
        banned: bans.rows[0].c
    }
}

async function allUserXp() {
    const { rows } = await db.q('SELECT xp FROM users')
    return rows.map(r => r.xp)
}

async function newestUsers(limit) {
    const { rows } = await db.q(
        'SELECT id, username, xp, created_at FROM users ORDER BY id DESC LIMIT ?',
        [lim(limit, 10)]
    )
    return rows
}

/* ==================== SETTINGS ==================== */

async function getSettings() {
    const def = defaults.defaultSettings()
    try {
        const { rows } = await db.q('SELECT `key`, value FROM settings')
        const out = { ...def }
        for (const r of rows) {
            try {
                out[r.key] = typeof r.value === 'string' ? JSON.parse(r.value) : r.value
            } catch (e) { /* abaikan baris korup */ }
        }
        return out
    } catch (e) {
        return def
    }
}

async function setSetting(key, value) {
    await db.q('UPDATE settings SET value = ?, updated_at = UTC_TIMESTAMP(3) WHERE `key` = ?', [JSON.stringify(value), key])
}

module.exports = {
    createUser, createGoogleUser, findUserByGoogleId, updateGoogleProfile,
    findUserByEmail, linkGoogleAccount, setUserEmail, normEmail,
    findUserByName, findUserById, listUsers, countUsers,
    addXp, setBanned, setUserRole, touchUser, countOwners,
    isVip, setVipPermanent, grantVipDays, revokeVip, listActiveVips,
    createVipRequest, pendingVipRequest, listVipRequests, findVipRequest, setVipRequestStatus,
    addComment, listComments, countComments, findComment, deleteComment, lastCommentAt,
    addChatMessage, pruneChat, listChat, findChatMessage, deleteChatMessage, lastChatAt,
    markWatchedDb, watchedForAnime,
    topAllTime, topSince, myRankAll, mySumSince, myRankSince,
    createSession, findSession, deleteSession,
    addXpEvent, countEventToday, existsUniqToday, recentXpEvents,
    dailyActiveUsers, stats, allUserXp, newestUsers,
    getSettings, setSetting, todayUtc
}
