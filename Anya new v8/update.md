📝 UPDATE LOG — REFACTORING & MODULARISASI SCRAPER

Update by: Kyuu — api.kyzzz.xyz

Dokumentasi pembaruan kode untuk memisahkan seluruh logika scraping dari file plugin ke modul mandiri di direktori lib/scrape/.

Plugin sekarang dibuat lebih bersih dan ringan. Tugas plugin hanya menerima perintah, memvalidasi input, memanggil fungsi scraper, lalu mengirimkan hasil kepada pengguna WhatsApp.

━━━━━━━━━━━━━━━━━━━━

📌 RINGKASAN PEMBARUAN

• Modularitas & Reusability
Seluruh logika HTTP request, parsing HTML/API, serta helper scraping dipindahkan ke lib/scrape/. Modul dapat digunakan kembali oleh plugin lain tanpa perlu menulis ulang logic scraping.

• Plugin Minimalis
File plugin sekarang hanya menangani command, validasi input, pemanggilan scraper, dan pengiriman hasil.

• Integritas Metadata & Watermark
Seluruh komentar watermark, header lisensi, dan kredit pembuat pada bagian atas plugin tetap dipertahankan.

━━━━━━━━━━━━━━━━━━━━

📂 MODUL SCRAPER BARU — lib/scrape/

1. hd.js
   Sumber: iLoveIMG, Remini API, Unblurimage.ai
   Export: hd, hdr, reminiHDFallback, hdvideo, hdvid

2. amfind.js
   Sumber: Bintang API / TikTok Preset AM
   Export: amfind

3. stickersearch.js
   Sumber: SigStick / Next.js data
   Export: searchPack, getPack

4. Spotify.js
   Sumber: Spotify Web Player / GraphQL Pathfinder & Spotidown
   Export: Spotify, spotify, spotifyUrl, parseTrack, parseSearch, formatTrack, formatSearch, searchSpotiDown

5. bingimage.js
   Sumber: Bing Image Search
   Export: scrapeBingPage, getBingImages

6. nekopoi.js
   Sumber: Nekopoi.care
   Export: search, getLatest, getCategory, getByGenre, getSchedule, getDetail, formatResults

7. pinlive.js
   Sumber: Pinterest BaseSearchResource
   Export: pinterest, createHTML, DEFAULT_COUNT, MAX_COUNT

8. bacakomik.js
   Sumber: BacaKomik.my
   Export: getRekomendasi, searchComic, getAllChapters, getChapterImages, formatSearch, formatPopular, formatChapters

9. animenotif.js
   Sumber: Alqanime.net
   Export: getLatest

10. jkt48.js
    Sumber: SHOWROOM Live API
    Export: fetchShowroomLives, formatDuration

━━━━━━━━━━━━━━━━━━━━

🛠️ PLUGIN YANG DIREFAKTOR

1. TOOLS

tools-hd.js
• Menggunakan fungsi hd dari lib/scrape/hd.js.
• Mengirim foto dengan resolusi tinggi.
• Memiliki fallback otomatis dari iLoveIMG ke Remini.

tools-hdvid.js
• Menggunakan fungsi hdvideo dari lib/scrape/hd.js.
• Mengirim video hasil enhancement hingga 2K.

amfind.js
• Menggunakan fungsi amfind dari lib/scrape/amfind.js.
• Mengirim detail preset Alight Motion dan link download dari TikTok.

━━━━━━━━━━━━━━━━━━━━

2. SEARCH

stickersearch.js
• Menggunakan searchPack dan getPack.
• Menangani sesi pemilihan sticker pack.
• Mengirim sticker menggunakan Baileys.

search-spotify.js
• Menggunakan fungsi scraper Spotify.
• Menangani pencarian lagu dan detail track Spotify.
• Mendukung parsing dan formatting hasil pencarian.

search-bingimage.js
• Menggunakan getBingImages.
• Menangani cache dan bookmark sesi.
• Mendukung pengiriman gambar secara batch.

search-nekopoi.js
• Menggunakan seluruh fungsi scraper Nekopoi.
• Mendukung command latest, search, genre, category, schedule, dan detail.

search-pinlive.js
• Menggunakan scraper Pinterest.
• Mendukung pembuatan HTML gallery.
• Mengirim viewer gallery interaktif melalui sendHTML.

━━━━━━━━━━━━━━━━━━━━

3. ANIME & NOTIFIER

anime-bacakomik.js
• Menggunakan fungsi pencarian, rekomendasi, daftar chapter, dan gambar reader dari BacaKomik.
• Mendukung pembacaan komik per halaman maupun per chapter.

animenotif.js
• Menggunakan getLatest.
• Menjalankan watcher setiap 15 menit.
• Mengirim broadcast otomatis ketika terdapat rilisan anime baru.

JKT48.js
• Menggunakan fetchShowroomLives dan formatDuration.
• Melakukan polling live SHOWROOM member JKT48 setiap 60 detik.
• Mengirim notifikasi otomatis ke grup.

━━━━━━━━━━━━━━━━━━━━

⚙️ KONFIGURASI BOT & SINKRONISASI GLOBAL

config.js
• Memperbarui nomor Owner dan nomor Bot.
• Mengaktifkan mode Self melalui global.self = true.
• Membersihkan duplikasi variabel botNumber dan opts.self.

main.js
• Menyinkronkan global.opts.self dengan global.self.
• Pairing code menggunakan global.nomorbot sebagai sumber utama.

handler.js
• Permission pesan sekarang mendukung global.self secara langsung.

info-runtime.js & main-menu.js
• Status SELF/PUBLIC membaca global.self atau global.opts.self.
• Nama owner disinkronkan dengan global.ownerName.

owner/self.js
• Menjaga sinkronisasi dua arah antara global.self dan global.opts.self ketika menggunakan command .self dan .public.

rpg/rpg-mentransfer.js
• Memperbaiki parsing array global.owner agar kompatibel dengan format developer list.

━━━━━━━━━━━━━━━━━━━━

🗄️ MIGRASI DATABASE 100% KE SQLITE

Database sekarang menggunakan sql.js sebagai pengganti lowdb.

Perubahan utama:

• Database JSON lama digantikan dengan SQLite melalui database.sqlite.
• global.db menyediakan akses langsung ke user, chat, settings, owners, dan data lainnya.
• Struktur lama tetap kompatibel melalui global.db.data.users, global.db.data.chats, dan lainnya.
• Handler tidak lagi melakukan dynamic import database pada setiap pesan.
• Sistem database sekarang menggunakan global.db.ensure(m, this).

━━━━━━━━━━━━━━━━━━━━

👑 SISTEM OWNER

Owner Utama
• Disimpan langsung di global.owner pada config.js.
• Tidak dapat dihapus melalui command bot.

Owner Tambahan
• Dikelola melalui command addown dan delown.
• Data disimpan pada tabel owners di database SQLite.
• Tidak lagi menggunakan file JSON eksternal.

Pengecekan permission pada handler dan listown menggabungkan owner utama dari global.owner dengan owner tambahan dari global.db.owners.

━━━━━━━━━━━━━━━━━━━━

🎨 INTEGRASI KYZZ-CANVAS

Seluruh sistem canvas Fun Card dan Total Chat telah dikonversi dari Hirara AI ke kyzz-canvas.

Tidak lagi menggunakan @napi-rs/canvas.

Modul utama:

• lib/canvas-fun.js
• lib/canvas-totalchat.js

Desain dan struktur visual tetap dipertahankan, tetapi seluruh proses rendering menggunakan kyzz-canvas.

FUN CARD
• Ukuran 900x540 dengan rasio 16:9.
• Gaya 3D Neo-Brutalism.
• Dot-grid background.
• Avatar frame.
• Name pill.
• Rating category.
• Score meter.
• Progress bar.
• Quote bubble.
• Dynamic theme colors.

TOTAL CHAT CARD
• Desain 3D Neo-Brutalism.
• Menggunakan SVG icons open-source.
• Menampilkan trophy, crown, medal, flame, chat, zap, dan sparkles.
• Frame PP grup.
• Group analytics.
• Total chat.
• Top 10 member.
• Avatar, nama, nomor WhatsApp, dan jumlah pesan.

Tetap kompatibel dengan adapter lama seperti renderCekCanvas, renderTotalPesanCanvas, dan getAvatarBuffer.

━━━━━━━━━━━━━━━━━━━━

🎭 FITUR CEK CANVAS 16:9

Seluruh command diwajibkan menggunakan handler.register = true.

Daftar plugin:

• fun-cekcantik.js
• fun-gantengcek.js
• fun-cekiq.js
• fun-cekbego.js
• fun-cektolol.js
• fun-cekwibu.js
• fun-cekgay.js
• fun-ceklesbi.js
• fun-cekalim.js
• fun-cekharam.js
• fun-cekjodoh.js
• fun-cekstres.js
• fun-ceksadboy.js
• fun-ceksange.js
• fun-cekbucin.js
• fun-cekdosa.js
• fun-ceksetia.js
• fun-ceksial.js
• fun-cekwatak.js

Beberapa fitur seperti ceksange, cekbucin, cekdosa, ceksetia, ceksial, dan cekwatak merupakan fitur baru yang diadaptasi dari Hirara AI.

━━━━━━━━━━━━━━━━━━━━

🏆 LEADERBOARD CHAT GRUP 16:9

File:
plugins/info/totalpesan.js

Top 1–10 ditampilkan langsung pada canvas 16:9 dengan:

• PP grup
• Nama grup
• Total pesan grup
• Ranking member
• PP member
• Nama member
• Nomor WhatsApp
• Jumlah chat

Rank 11 dan seterusnya ditampilkan melalui caption teks lengkap dengan mentions.

Sistem terintegrasi dengan database lib/chat.json dan menggunakan handler.register = true.

━━━━━━━━━━━━━━━━━━━━

🧹 PEMBERSIHAN MENU BOT

File yang diperbarui:

• plugins/info/main-menu.js
• plugins/_system/_allmenu.js

Menu sekarang hanya menampilkan satu command utama dari setiap plugin dengan membaca help[0], bukan seluruh alias.

Hasilnya, tampilan menu menjadi lebih ringkas, bersih, dan mudah dibaca.

━━━━━━━━━━━━━━━━━━━━

✅ HASIL AKHIR

Refactoring ini membuat struktur bot menjadi lebih modular, ringan, dan mudah dikembangkan.

Logic scraping sekarang terpisah dari plugin, database telah dimigrasikan ke SQLite, sistem owner dibuat lebih terstruktur, dan fitur canvas telah menggunakan kyzz-canvas tanpa @napi-rs/canvas.

Update by Kyuu
api.kyzzz.xyz