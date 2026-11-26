# Catatan project: ayanaMD (WhatsApp bot, Baileys v7)
- Sumber: sebelumnya folder simple-wabot-main, isinya dipindah ke root panel (index.js, main.js, config.js, package.json, lib/, plugins/).
- MAIN_FILE = index.js (default). index.js adalah wrapper yang menjalankan main.js dan auto-restart.
- Login WhatsApp pakai pairing code. Nomor bot disimpan di .env sebagai PAIRING_NUMBER (main.js membaca via process.loadEnvFile). Ada jeda 5 detik sebelum requestPairingCode.
- Folder session/ = sesi WA. Jika reason 500 (badSession) atau 401 (loggedOut), hapus folder session lalu restart dan minta pairing code baru.
- Reason 515 setelah pairing itu normal, bot reconnect sendiri.
- Bot sudah terhubung ke nomor 6285136967407 (Pairing berhasil).
- Folder Animash (repo Kraiiixd/animash branch test) sudah tidak ada di panel.
- Dependensi di root diinstall lewat startup command (npm install).
