# Animash (platform streaming anime)

- Entry: `Animash/index.js` (Express + EJS). MAIN_FILE panel = `Animash/index.js`.
- Startup panel hanya npm install di root. Dependency ada di `Animash/node_modules`, jadi jalankan `cd Animash && npm install` setelah ganti dependency.
- Env: `Animash/index.js` memuat `Animash/.env` dan `.env` root (berisi DB_*). Jangan pakai path default dotenv.
- Database: MySQL panel (s771_animash). Env DB_HOST, DB_PORT, DB_DATABASE, DB_USERNAME, DB_PASSWORD. Tanpa DB_HOST, situs publik tetap jalan, akun/EXP/admin/chat/VIP nonaktif.
- Driver: `mysql2` (`lib/db.js`). `lib/migrate.js` membuat tabel idempoten saat start. `lib/store.js` semua query data, pakai `?` placeholder dan `LIMIT ?` dengan angka bulat.
- Sebelumnya pakai PostgreSQL eksternal (pg, pg-mem) dan sudah dihapus. Jangan dikembalikan.
- Tes: `cd Animash && node --test test/*.js` (14 tes, tanpa DB).
- Repo GitHub: Kraiiixd/animash, branch test. AI auto backup aktif.
- Sisa: halaman yang butuh login (register/login/chat/admin) belum dites end-to-end karena belum ada akun uji.
