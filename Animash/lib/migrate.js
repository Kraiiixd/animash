// Migrasi skema + seed awal (MySQL). Idempoten (CREATE TABLE IF NOT EXISTS),
// aman dijalankan setiap cold start.
const db = require('./db')
const defaults = require('./defaults')

const TABLES = [
    `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(191) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL DEFAULT '',
        google_id VARCHAR(191) NULL,
        email VARCHAR(191) NULL,
        avatar_url TEXT NULL,
        role VARCHAR(32) NOT NULL DEFAULT 'user',
        vip TINYINT(1) NOT NULL DEFAULT 0,
        vip_until DATETIME(3) NULL,
        xp INT NOT NULL DEFAULT 0,
        is_banned TINYINT(1) NOT NULL DEFAULT 0,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        last_seen_at DATETIME(3) NULL,
        INDEX idx_users_google_id (google_id),
        INDEX idx_users_email (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS comments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        anime_id VARCHAR(191) NOT NULL,
        eps_id VARCHAR(191) NOT NULL,
        body TEXT NOT NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        INDEX idx_comments_video (anime_id, eps_id),
        INDEX idx_comments_user (user_id, id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS sessions (
        token VARCHAR(191) PRIMARY KEY,
        kind VARCHAR(32) NOT NULL,
        ref_id INT NOT NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        expires_at DATETIME(3) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS xp_events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        event_key VARCHAR(64) NOT NULL,
        amount INT NOT NULL,
        label VARCHAR(255) NULL,
        uniq VARCHAR(191) NULL,
        day VARCHAR(10) NOT NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        INDEX idx_xp_user_day (user_id, day),
        INDEX idx_xp_day (day),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS settings (
        \`key\` VARCHAR(191) PRIMARY KEY,
        value JSON NOT NULL,
        updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS watched_episodes (
        user_id INT NOT NULL,
        anime_id VARCHAR(191) NOT NULL,
        eps_id VARCHAR(191) NOT NULL,
        watched_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        PRIMARY KEY (user_id, anime_id, eps_id),
        INDEX idx_watched_user (user_id, watched_at),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS chat_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        body TEXT NOT NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
    `CREATE TABLE IF NOT EXISTS vip_requests (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        via VARCHAR(32) NOT NULL,
        proof TEXT NOT NULL,
        status VARCHAR(32) NOT NULL DEFAULT 'pending',
        processed_by INT NULL,
        created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        processed_at DATETIME(3) NULL,
        INDEX idx_vipreq_status (status, id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`
]

async function seed() {
    // Akun OWNER dibuat otomatis dari env OWNER_USERNAME/OWNER_EMAIL saat
    // user tsb register/login (lihat authUtil.maybeBootstrapOwner).

    // Seed settings default (lewati yang sudah ada)
    const def = defaults.defaultSettings()
    for (const key of Object.keys(def)) {
        const { rows: r } = await db.q('SELECT 1 FROM settings WHERE `key` = ?', [key])
        if (!r.length) {
            await db.q('INSERT INTO settings (`key`, value) VALUES (?, ?)', [key, JSON.stringify(def[key])])
        }
    }
}

async function run() {
    if (!db.enabled()) return false
    for (const sql of TABLES) await db.q(sql)
    await seed()
    return true
}

// Promise memoized: migrasi hanya jalan SEKALI per proses
let ready = null
function ensureMigrated() {
    if (!db.enabled()) return Promise.resolve(false)
    if (!ready) ready = run()
    return ready
}

module.exports = { ensureMigrated }
