/*
 ┌──────────────────────────────────────────────────────────────┐
 │  SETTINGS — satu-satunya file pengaturan bot (gaya global.*) │
 │  ⚠️  Jangan kirim/screenshot file ini: berisi kunci rahasia.  │
 └──────────────────────────────────────────────────────────────┘
*/

//================= IDENTITAS =================\\
// Nomor owner TIDAK dikunci lagi: ganti langsung di sini. Kalau nomor owner diganti, cek juga database/owners.json
// (daftar owner hasil .addowner / .claimowner) dan hapus nomor lama di sana kalau tidak dipakai lagi.
global.botname = '× - vanXone </>'                // nama bot
global.ownername = '× - PallXone </>'          // nama owner
global.ownernumber = '6285869514660'      // nomor owner utama (tanpa + / spasi) -> tampil di .owner, dipakai .report, dll
global.owner = []                         // owner TAMBAHAN, mis. ['62812xxxxxxx'] (atau pakai .addowner / .claimowner)
global.prefix = '.'
global.sessionName = 'session'          // nama folder sesi login (jangan diubah kalau bot sudah login)
global.pairingNumber = ''                // nomor WA bot untuk pairing code, contoh '628123456789' (kosong = ditanya di console, cuma kalau belum login)
global.packname = '× - vanXone </>'         // nama pack stiker
global.author = '× - PallXone </>'           // author stiker
global.footer = 'By × - vanXone </>'

//================= MENU & TAMPILAN =================\\
global.thumbnail = 'https://img3.pixhost.to/images/6927/798844258_media_1793795404996.jpg'                   // FOTO THUMBNAIL BOT (menu, preview, kartu): link https://... ATAU path file lokal, mis. './media/thumbnail.jpg'. Kosong = gambar bawaan × - vanXone </>. Ganti lewat chat: .ubah thumb
global.thumbnailGif = false              // GIF THUMBNAIL: true = menu memakai GIF/video di bawah | false = hanya foto (GIF mati)
global.thumbnailvid = 'https://raw.githubusercontent.com/ManzzyGacor/Urlmanzzy/main/file_1790604438988_521.mp4'
                                         // sumber GIF: link .mp4 ATAU path lokal, mis. './media/thumbnail.mp4'. Link mati -> otomatis hanya foto
global.music = 'https://cdn.nekohime.site/file/j8n4a9q4.mp4'   // voice note setelah menu ('' = nonaktif)
//================= MENU: ANIMASI LOADING + AUDIO =================\\
// Alur .menu / .allmenu: "Loading ." -> "Loading .." -> "Loading ..." -> "Loading Complete ✓" (pesan di-EDIT) -> menu asli -> audio.
// Perubahan di sini langsung berlaku setelah bot di-restart.
global.menuLoading = true               // true = animasi loading sebelum menu | false = langsung menu
global.menuLoadingDelay = 500           // jeda tiap frame animasi (milidetik)
global.menuWithAudio = true             // true = kirim audio tepat di bawah menu | false = menu saja
global.menuAudio = './media/menu.mp3'   // path lokal ATAU link https://... (file lokal tidak ada -> otomatis pakai global.music di bawah)
global.menuAudioPtt = false             // true = audio dikirim sebagai voice note | false = audio biasa
global.menuCommands = ['menu', 'help', 'allmenu']   // perintah yang memakai alur ini
global.menuFlowMainOnly = true          // true = hanya .menu/.allmenu polos (pilih kategori lewat tombol tidak mengulang animasi & audio)

global.channel = '120363424132521336@newsletter'     // jid channel untuk label "Diteruskan" ('' = nonaktif)
global.channeln = '× - vanXone </>'
global.richMode = true                  // pesan bertombol/carousel. false = teks biasa
global.richHints = true                 // petunjuk "balas pesan ini dengan angka" di kartu bertombol
global.uiMode = 'text'                  // TAMPILAN: 'text' = balasan teks biasa | 'rich' = UI kartu HTML. Ganti kapan saja lewat chat: .uimode text / .uimode rich
global.uiCopy = 'auto'                  // tombol Salin di mode rich: 'auto' (hasil berisi data) | 'all' (semua balasan) | 'off'
global.uiPlain = []                     // perintah yang tetap teks biasa, mis. ['ai', 'hash']
global.uiBotJid = '867051314767696@bot' // JID bot untuk pesan rich (sama seperti di ytPlayer)
global.uiTheme = 'obsidian'             // TEMA KARTU RICH: 'obsidian' (dark midnight neon, bawaan) | 'angker' (gelap seram) | 'neraka' | 'iblis' | 'aurora' | 'sunset' | 'ocean' | 'emerald' | 'sakura' | 'gold' | 'ruby' | 'mono'. Ganti lewat chat: .tema <nama>
global.richAutoRender = true            // true = kartu rich langsung tampil tanpa tombol "Unduh" (edit-bypass otomatis). false = perilaku lama
global.uiMenuBanner = false            // true = foto thumbnail jadi banner di atas kartu menu rich (bawaan mati)
global.uiNavButtons = false             // true = tampilkan lagi tombol native "Tap Here!" di bawah kartu menu
global.uiTapLink = false                // true = tap perintah di kartu membuka chat bot dengan perintah terisi (wa.me)

//================= KONTAK =================\\
global.ig = 'rifalzuckerberg'
global.tele = '× - Twelve </>'
global.saluran = 'https://whatsapp.com/channel/0029Vb8ahQ57IUYR12Uvqx2q'
global.wagc = ''
// Auto join Saluran & Grup resmi dikunci (lib/autojoin.js dijaga lib/integrity.js), tidak ada pengaturannya di sini.

//================= GRUP =================\\
global.antilink = { maxWarn: 3 }        // setelah N peringatan pelanggar dikeluarkan (0 = hanya hapus + peringatan)
global.warnLimit = 3                    // batas .warn / antibadword sebelum dikeluarkan (bot harus admin)

//================= DOWNLOADER =================\\
global.downloader = {
  maxMB: 80,            // batas ukuran file
  maxImages: 10,        // batas foto/slide per permintaan
  ytQuality: '720',     // 360 / 480 / 720 / 1080
  cobalt: { url: '', apiKey: '' },   // opsional (instance cobalt milikmu)
  scriptmind: true,     // YouTube lewat scriptmind.co
  ytultra: true,        // YouTube lewat ytultra.com
  cobaltPool: true,     // cobalt komunitas (instances.cobalt.best)
  scrapers: true,       // TikTok (mobile API, snaptik) & Instagram (savefromins, instaloadr)
  ytdlp: {
    path: '',           // kosong = otomatis
    cookies: '',        // path cookies.txt (atau kirim lewat .ytcookies)
    proxy: '',          // contoh 'http://user:pass@host:port' (atau .ytdlp proxy)
    autoInstall: true,
    maxMinutes: 30
  }
}

//================= API KEY OPSIONAL (fitur hasil porting × - vanXone </>) =================\\
global.apiKeys = { kyzz: 'kyzz87061175', azbry: '', siputzx: '' }   // kyzz WAJIB untuk: .brat(black/green/pink/gojo/v2/vermeil/vid*) .qc .ssweb .twitstalk. azbry = .spotifydl (jika API-nya minta kunci)
// ---- API key tambahan untuk fitur hasil porting "plugin_baruuu" (kosongkan = fitur terkait menjawab 'butuh apikey') ----
Object.assign(global.apiKeys, {
  neoxr: 'wva249cmayitsulf0nqevf',     // api.neoxr.eu   -> .attp2 .emojimix .smeme-animated .text2img3 (dan .attp/.emojitoimage/.linesticker dll)
  cuki: '',      // opsional (default bawaan 'cuki-x') -> .gita .wormgpt .starboy .watercolortext .caribug .sendngl
  covenant: '',  // .melolo (isi kalau penyedia API meminta kunci)
  firefly: '',   // firefly.maiku.my.id -> .text2img .npmstalk .ytstalk
  obscura: '',   // api.obscuraworks.org -> .nikparser
  groq: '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',      // console.groq.com (gratis) -> .transkrip
  vercel: '',    // token Vercel -> .deploy (owner)
  shoppanel: 'sk_live_f2bf413384ed6a217da3ed7b870e19370182f0d632dccc00'  // reseller API panel -> .produkpanel .belipanel .cekpay dst. (kategori panel)
})
//================= APIKEY - ISI DISINI =================\\
// Semua apikey fitur dikumpulkan di sini (TIDAK ada lagi apikey yang ditanam di dalam fitur). Isi di antara tanda kutip, simpan, lalu restart bot.
// Kosong = fitur terkait membalas "butuh apikey" (tidak crash). Cara dapat apikey ada di komentar tiap baris.
global.lolkey = '65663da894ff86ca7fdd8b3a'      // LoLHuman  -> daftar di https://api.lolhuman.xyz , login, apikey ada di halaman Dashboard (free tier harian). Dipakai: .superhero .stikerwa .kannabrat .ohno .meme2 .meme3 .pacarsertifikat .facedetector
global.btc = ''         // BetaBotz  -> daftar di https://api.betabotz.eu.org , apikey muncul di dashboard setelah login (format btz-xxxx). Dipakai fitur hasil port yang memanggil api.betabotz
global.xyro = ''        // Xyroinee  -> daftar di https://api.xyroinee.xyz , apikey ada di menu Profile/Dashboard. Dipakai fitur hasil port yang memanggil api.xyroinee
global.neoxrkey = 'wva249cmayitsulf0nqevf'  // Neoxr API -> daftar di https://api.neoxr.eu , apikey ada di dashboard. Dipakai: .attp2 .emojimix .getmusik .carimusik .pixiv .bingimage .jadwalbola dll (sekitar 90 fitur)
global.cukikey = 'cuki-x'      // Cuki API  -> https://api.cuki.biz.id (kunci publik 'cuki-x' sudah cukup; boleh diganti kunci pribadi). Dipakai: .pin .pap .lahelu .susutaro .hotline dll
global.anabotkey = 'freeApikey' // Anabot    -> https://anabot.my.id (kunci publik 'freeApikey'; kunci premium dibeli dari pemilik API). Dipakai: .ringtone .izen dan downloader cadangan
global.theresavkey = 'JpLZ3'   // Theresav  -> https://api.theresav.biz.id , minta kunci ke pemilik API. Dipakai: .bratcewek2 .animebrat2 .animebrat3
global.miftahkey = 'miftah'    // Miftahganzz -> https://api.miftahganzz.my.id (kunci publik). Dipakai: scraper downloader Twitter cadangan
global.fgsikey = ''     // FGSI      -> https://fgsi.dpdns.org , daftar lalu ambil apikey (format fgsiapi-xxxx). Dipakai: .sora2 dll
global.albykey = ''     // Alby API  -> https://albyoffc.my.id , daftar lalu ambil apikey (format albymd-xxxx). Dipakai: .suppbypass
global.xrinakey = ''    // Xrina     -> https://apiii-xrina.vercel.app , minta kunci ke pemilik API. Dipakai: .rch (react channel)
global.fireflykey = ''  // Firefly   -> https://firefly.maiku.my.id , daftar lalu ambil apikey. Dipakai: .pinvid .text2img .npmstalk .ytstalk
global.aquakey = ''     // Free-RestAPI (Aqua) -> https://free-restapi.biz.id , daftar lalu ambil apikey. Dipakai: .ai-models .kimi-vision .talkingphoto .age-detection .gpt2image
global.geminikey = ''   // Google Gemini -> https://aistudio.google.com/apikey (gratis, klik "Create API key"). Dipakai: vision/nanobanana, .aiagent, fitur AI gambar
global.groqkey = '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'     // Groq      -> https://console.groq.com/keys (gratis). Dipakai: .transkrip dan .aiagent
global.jasaotpkey = ''  // JasaOTP   -> https://jasaotp.id , daftar lalu ambil apikey di menu API. Dipakai: layanan nomor OTP (.nokos versi JasaOTP)
global.fishkey = ''     // Fish Audio -> https://fish.audio , menu API Keys. Dipakai: suara AI (voice karakter)
global.youtubekey = ''  // YouTube Data API v3 -> https://console.cloud.google.com (aktifkan YouTube Data API v3 lalu buat API key). Dipakai: pencarian YouTube resmi
global.topmediakey = 'dac23a9006fc4039ae6aac98ae7c7b46' // TopMedia -> kunci layanan topmedia (scraper media). Ganti kalau pemilik layanan memberi kunci baru
global.loaderkey = 'dfcb6d76f2f6a9894gjkege8a4ab232222'  // loader.to/savenow -> https://loader.to , daftar lalu ambil apikey. Dipakai: .ytmp3 .ytmp4
global.pitucodekey = '7C0dEefbfc1'  // PituCode  -> https://api.pitucode.com , dipakai: .ceknamadana (cek nama e-wallet)

Object.assign(global.apiKeys, {
  lolhuman: global.lolkey, betabotz: global.btc, xyroinee: global.xyro,
  neoxr: global.neoxrkey || global.apiKeys.neoxr || '', cuki: global.cukikey, anabot: global.anabotkey, theresav: global.theresavkey,
  miftah: global.miftahkey, fgsi: global.fgsikey, alby: global.albykey, xrina: global.xrinakey,
  firefly: global.fireflykey || global.apiKeys.firefly || '', aqua: global.aquakey, gemini: global.geminikey,
  groq: global.groqkey || global.apiKeys.groq || '', jasaotp: global.jasaotpkey, fishaudio: global.fishkey, youtube: global.youtubekey,
  topmedia: global.topmediakey, loaderto: global.loaderkey, pitucode: global.pitucodekey
})

global.APIs = {                         // alamat dasar API (dipakai plugin baru). Ganti kalau alamat penyedia API berubah
  kyzz: 'https://api.kyzzz.xyz',
  siputzx: 'https://api.siputzx.my.id',
  azbry: 'https://api.azbry.com',
  deline: 'https://api.deline.web.id'   // .bratcewek
}

//================= PLUGIN BARU (hasil port 'plugin baru') =================\\
global.ghTokens = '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'                    // token GitHub (classic, scope: gist + repo) -> .gist .upgh/.url/.cdn .ubah
global.userGh = 'dkzrikyu181-ux'                      // username GitHub pemilik token (repo CDN: cdn1..cdn5 dibuat otomatis)
global.tgToken = '9186632739:AAG2CaaAXQNCfqQ_YRbQzfpORJztUf6GM1I'                     // token bot Telegram (dari @BotFather) -> .sticketele
global.fotoreply = 'https://img3.pixhost.to/images/6927/798844258_media_1793795404996.jpg'                  // foto untuk reply palsu (kosong = pakai global.thumbnail). Ganti lewat .ubah reply
// global.downloader.loaderKey = ''     // opsional: apikey savenow/loader.to untuk .ytmp3/.ytmp4 (kosong = kunci bawaan)

//================= PAYMENT GATEWAY (AutoOrder QRIS) =================\\
// Docs: https://auto-order.alxzyy.my.id/docs  -> pembayaran QRIS otomatis (order toko, topup saldo bot, premium)
global.autoorder = {
  apiKey: 'AOC-32B4A15AFEB7511213E8CBD112D2A82A8403BE533F047184',  // X-API-Key dari dashboard AutoOrder (kosong = fitur QRIS otomatis mati)
  baseUrl: 'https://auto-order.alxzyy.my.id/api/v2',
  minTopup: 1000,        // minimal topup saldo bot (Rp). Batas API: 300
  maxTopup: 1000000,     // maksimal sekali bayar (Rp). Batas API: 10.000.000
  topupRate: 1,          // 1 Rp = N saldo bot (money). Contoh 10 -> bayar Rp1.000 dapat 10.000 money
  maxPending: 3,         // maksimal tagihan QRIS yang belum dibayar per user
  premium: { 7: 5000, 30: 15000 },  // paket premium otomatis: { hari: harga Rp }. Kosongkan {} untuk mematikan .premqris
  storageKey: '',        // key Storage (ak_live_...) bila beda dari apiKey; kosong = pakai apiKey
  nokos: true,           // jual nomor virtual OTP (.nokos). Harga dipotong dari saldo bot pembeli, modal dari saldo AutoOrder milikmu
  nokosMarkup: { percent: 10, flat: 0 }   // untung: harga jual = (harga API x (1+percent/100)) + flat, lalu x topupRate jadi saldo bot
}

//================= PANEL PTERODACTYL MULTI-SERVER (v1-v5) =================\\
// Dipakai fitur: cadminv1..v5, listserverv1..v5, delserverv1..v5, serverinfov1..v5, listadminv1..v5, deladminv1..v5, gcseller, rolemanager
// Kosongkan domain/apikey server yang tidak dipakai. ownerPanels/sellers = nomor (tanpa +) yang boleh mengelola panel.
global.pterodactyl = {
  ownerPanels: [],
  sellers: [],
  server1: { domain: '', apikey: '', capikey: '', egg: 15, nestid: 5, location: 1 },
  server2: { domain: '', apikey: '', capikey: '', egg: 15, nestid: 5, location: 1 },
  server3: { domain: '', apikey: '', capikey: '', egg: 15, nestid: 5, location: 1 },
  server4: { domain: '', apikey: '', capikey: '', egg: 15, nestid: 5, location: 1 },
  server5: { domain: '', apikey: '', capikey: '', egg: 15, nestid: 5, location: 1 }
}

//================= VPS DIGITALOCEAN (.createvps, .listvps, .cekvps, .delvps) =================\\
global.digitalocean = {
  token: '',             // API token DigitalOcean (kosong = fitur VPS nonaktif)
  region: 'sgp1',
  ownerPanels: [],
  sellers: []
}

//================= SMM / SUNTIK SOSMED (.smmorder, .smmservices, .smmstatus) =================\\
global.alipshop = { baseUrl: '', apiKey: '' }   // kosong = fitur SMM menampilkan peringatan belum diatur

//================= AI (.ai) =================\\
global.ai = {
  provider: 'openai',   // 'openai' (kompatibel OpenAI/OpenRouter/Groq) atau 'anthropic' (Claude resmi)
  url: 'https://api.openai.com/v1/chat/completions',
  apiKey: '',           // ISI DI SINI. Kosong = pakai layanan gratis (Pollinations)
  model: 'gpt-4o-mini', // untuk anthropic mis. 'claude-sonnet-5-5'
  free: { url: 'https://gen.pollinations.ai/v1/chat/completions', model: 'openai' },
  system: 'Kamu adalah × - vanXone </>, asisten WhatsApp yang ramah dan membantu. Jawab singkat, jelas, dan dalam bahasa yang dipakai pengguna.'
}

//================= LAIN-LAIN =================\\
global.weather = { name: 'Jakarta, Indonesia', lat: -6.2088, lon: 106.8456 }

//================= PESAN BOT =================\\
global.mess = {
  error: {
    fitur: 'Hah?! Eror?! 💢 Ini pasti gara-gara kamu yang aneh-aneh! Sana laporin ke × - vanXone </> (6281220822639) biar dia yang urus! 😤'
  },
  only: {
    group: 'Hmph! 😤 Fitur ini cuma bisa dipake di dalam grup ya! Jangan sok asik mau pake di sini!',
    owner: 'Heh! 💢 Kamu pikir kamu siapa? Cuma *× - vanXone </>* yang boleh perintah-perintah aku pake fitur ini!',
    admin: 'Sadar diri dong! 😤 Fitur ini khusus buat Admin grup aja. Kamu kan bukan siapa-siapa di sini!',
    badmin: 'Gimana aku mau kerja kalau aku nggak dijadiin Admin? 💢 Cepetan jadiin aku Admin dulu, baru aku bantuin!'
  }
}
