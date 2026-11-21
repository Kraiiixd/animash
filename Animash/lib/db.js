// Koneksi MySQL (database panel KiosPanel). Aktif hanya jika DB_HOST diset —
// tanpa itu situs PUBLIK tetap jalan normal (mode tanpa DB),
// hanya fitur akun/EXP/admin yang nonaktif.
// Variabel: DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME, DB_PASSWORD (disimpan panel di .env).
const mysql = require('mysql2/promise')

let pool = null

function enabled() {
    return Boolean(process.env.DB_HOST)
}

function getPool() {
    if (!enabled()) return null
    if (!pool) {
        pool = mysql.createPool({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT) || 3306,
            database: process.env.DB_DATABASE,
            user: process.env.DB_USERNAME,
            password: process.env.DB_PASSWORD,
            connectionLimit: 5,
            waitForConnections: true,
            connectTimeout: 10000,
            // Semua waktu disimpan & dibaca dalam UTC
            timezone: 'Z',
            // TINYINT(1) jadi boolean, supaya cocok dengan kode (u.vip === true)
            typeCast(field, next) {
                if (field.type === 'TINY' && field.length === 1) {
                    const v = field.string()
                    return v === null ? null : v === '1'
                }
                return next()
            }
        })
        pool.pool.on('connection', (conn) => conn.query("SET time_zone = '+00:00'"))
    }
    return pool
}

// Jalankan SQL dengan placeholder ?. Return { rows, insertId, affectedRows }.
async function q(text, params) {
    const p = getPool()
    if (!p) throw new Error('DB_HOST belum diset — fitur database nonaktif')
    const [res] = await p.query(text, params || [])
    const isRows = Array.isArray(res)
    return {
        rows: isRows ? res : [],
        insertId: isRows ? undefined : res.insertId,
        affectedRows: isRows ? undefined : res.affectedRows
    }
}

// Khusus pengujian: buang pool supaya tiap suite mulai dari awal
function resetForTests() {
    pool = null
}

module.exports = { q, enabled, getPool, resetForTests }
