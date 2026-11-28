// getDatabase() -> instance database × - vanXone </> yang SUDAH di-init (dipakai bersama engine 3, satu sumber data: database/vanxone/*.json).
// Sebelumnya file ini berisi class asli yang tidak pernah di-init -> error "Database belum diinisialisasi".
export { getDatabase, initDatabase, Database } from '../../../engine3/src/lib/vanxone-database.js'
export { default } from '../../../engine3/src/lib/vanxone-database.js'
