import { watchFile, unwatchFile } from 'fs'
import chalk from 'chalk'
import { fileURLToPath } from 'url'

// Simpan file ini → bot reload otomatis.

// ═══════════════ IDENTITAS ═══════════════
global.owners = [6285869514669]
global.ownername = 'Ripal Tech'
global.nomorbot = '6287786720099'
global.namebot = "Kaguya MD"
global.nameSaluran = "Kaguya MD | Ripal Ch."
global.idSaluran = "120363290012666602@newsletter"
global.creator = "YannRzy Official"
global.versi = "6.0.0"
global.paircode = "YANNRZYY"

// ═══════════════ BOT ═══════════════
global.platforms = { whatsapp: true, telegram: true }   // telegram dilewati kalau token kosong

global.public = true           // WhatsApp: true = semua orang | false = owner saja
global.publicTelegram = true    // Telegram: true = semua orang | false = owner saja
global.autoLidToJid = true      // auto convert LID → JID
global.hanyaTerdaftar = true    // hanya user terdaftar yang disimpan ke database
global.wajibDaftar = true       // semua fitur plugin wajib .daftar dulu
global.bebasDaftar = ['daftar', 'xp-register', 'unreg', 'xp-unregister', 'unregister']   // boleh dipakai tanpa daftar
global.replyCardOn = true       // m.reply tampil sebagai reply card
global.dbEngine = 'sqlite'      // 'sqlite' (otomatis JSON kalau gagal) | 'json'
global.grupbot = false           // hanya melayani grup di daftar .grupbot
global.pconly = false           // hanya private chat
global.gconly = false           // hanya grup
global.anticall = "off"         // off | tolak | block
global.multiplier = 38          // RPG: makin besar, level makin sulit
global.prefix = ["", ".", "!", ","]

// global.updateUrl = ""        // link zip untuk .updatebot
// global.updateToken = ""      // token GitHub (repo private)

global.mess = {
    wait: "Tunggu sebentar ya, lagi aku urus dulu...",
    owner: "Khusus owner. Yang ini nggak bisa aku bukain~",
    admin: "Khusus admin. Nanti aku kena omel kalau nekat!",
    premium: "Yang ini khusus premium. Menarik sih, tapi belum bisa~",
    group: "Fitur ini cuma jalan di dalam grup ya!",
    private: "Fitur ini cuma bisa dipakai di private chat ya!"
}

// ═══════════════ MEDIA ═══════════════
global.audioMenu = "https://cdn.zass.in/DtCQB2nUiE.mp3"
global.thumb = {
    utama: "https://cdn.zass.in/fzKQWzR6Tp.jpg",
    menu: "https://cdn.zass.in/fzKQWzR6Tp.jpg",
    store: "https://cdn.zass.in/IZwNuHsCYw.jpg",
    videoMenu: "https://cdn.zass.in/8yaSI5BefZ.mp4",
    docMenu: "https://cdn.zass.in/ztGCbJeVZV.pdf"
}
global.stickerPack = {
    packname: global.namebot,
    author: `\nMade By YannRzy Tech\nBot: ${global.nomorbot}\n\n\n\n\n\n${global.namebot}`
}

// ═══════════════ API & TOKEN ═══════════════
global.APIs = { yann: 'https://api.yannrzy.my.id' }
global.APIKeys = { 'https://api.yannrzy.my.id': 'YOUR-APIKEY' }

// Premku (plugins/premku) — key ambil di https://premku.com, atau env PREMKU_API_KEY
global.premku = { apiKey: process.env.PREMKU_API_KEY || '' }

global.tokengh = ""   // GitHub (.setghtoken)

// Reseller Panel — key juga bisa lewat env BELIPANEL_API_KEY
// ambil key dan set di https://zanspiwptero.shoppanel.my.id/developer
global.belipanel = {
    url: "https://zanspiwptero.shoppanel.my.id",
    apiKey: process.env.BELIPANEL_API_KEY || process.env.YANNPANEL_API_KEY || process.env.ZANPANEL_API_KEY || "",
    panelUrl: ""                // panel default untuk cekserver / renew (boleh kosong)
}

global.vercel = {
    token: process.env.VERCEL_TOKEN || "",
    teamId: ""                  // isi hanya kalau deploy ke Team
}

global.telegram = {
    token: "",   // @BotFather atau env TELEGRAM_TOKEN
    owners: [7113158281],       // ID angka (kirim /myid ke bot)
    dropPending: true,          // abaikan pesan numpuk saat bot mati
    maxAgeSec: 0,               // abaikan pesan lebih tua dari N detik (0 = off)
    registerCommands: true,     // daftarkan /menu, /myid, /ping
    hideCategories: ['rich', 'rpg', 'relationship', 'user', 'fun', 'clan', 'economy'],   // tidak tampil & tidak direspon di Telegram

    // promosi ke semua user yang pernah /start (berhenti lewat /stop)
    promo: {
        enabled: true,
        perDay: 2,              // kali kirim per hari
        minGapHours: 6,         // jarak minimal antar kiriman
        windowStart: 8,         // jam kirim acak (WIB): dari ...
        windowEnd: 22,          // ... sampai
        buttons: true           // tombol "Beli Panel" & "Menu"
        // texts: ["teks 1", "teks 2"]   // opsional: ganti teks bawaan
    }
}

// ═══════════════ PERFORMA ═══════════════
global.optimizer = {
    maxMsgAgeSec: 0,            // 0 = pesan lama tidak pernah dilewati
    maxPendingPerChat: Infinity,
    memSoftRatio: 1,            // 1 = pembersihan memori tidak pernah jalan
    memHardRatio: 1,
    rssHardRatio: 1,
    connectStuckMs: 86_400_000, // watchdog reconnect saat "connecting"
    deadSocketMs: 86_400_000,   // watchdog reconnect saat websocket mati
    tmpMaxAgeMs: 86_400_000,    // file temp dihapus setelah 1 hari
    quiet: false
}

global.antiban = {
    minDelayMs: 1200,           // jeda minimum antar pesan
    maxDelayMs: 3200,           // jeda maksimum (acak)
    perMinute: 20,              // maks pesan keluar / menit
    perChatPerMinute: 10        // maks per chat / menit
}

// ═══════════════ SEWA BOT ═══════════════
global.sewamode = false         // true = grup wajib sewa
global.sewaAutoLeave = false    // true = keluar otomatis saat sewa habis

// hari: null = permanen | pakai: .sewa bulanan
global.sewaPlans = [
    { id: "harian",   nama: "1 Hari",   hari: 1,    harga: 2000 },
    { id: "mingguan", nama: "7 Hari",   hari: 7,    harga: 10000 },
    { id: "bulanan",  nama: "30 Hari",  hari: 30,   harga: 25000 },
    { id: "3bulan",   nama: "90 Hari",  hari: 90,   harga: 60000 },
    { id: "permanen", nama: "Permanen", hari: null, harga: 100000 }
]

// ═══════════════ PEMBAYARAN ═══════════════
global.qrisStatic = "00020101021126570011ID.DANA.WWW011893600915302169795102090216979510303UMI51440014ID.CO.QRIS.WWW0215ID10265029601680303UMI5204549953033605802ID5923Toko Digital Store Iyan6013Kab. Kotabaru6105721626304048D"

// QRIS GoPay otomatis (.order) — token = INTERNAL_TOKEN di Vercel
global.merchantGw = {
    url: "",
    token: "",
    storeName: "Toko Digital Store Iyan",
    ttlMin: 10,                 // order hangus kalau belum dibayar (menit)
    graceMin: 45,               // tetap dicek setelah hangus (menit)
    pollSec: 8,                 // jeda cek saat ada yang ditunggu (detik)
    idlePollSec: 30,            // jeda cek saat sepi (detik)
    notifyIncoming: true,       // notif ke owner tiap uang masuk
    donateMax: 10000000,        // maks donasi per transaksi
    donateChannel: "120363290012666602@newsletter"           // ID saluran WhatsApp untuk notif donasi masuk, contoh: "120363xxxxxxxxxxxx@newsletter"
                                // kosong = tidak kirim ke saluran | bot harus admin/pemilik saluran, kalau bukan tidak dikirim
}

global.sociabuzz = { username: 'azresenpai' }

// ═══════════════ TOKO ═══════════════
// Kunci = kode produk (.order <kode>) | cat: script / web / jasa / lain
// Opsional: demo (link) | deliver (link/teks kirim otomatis setelah lunas) | file (nama file di lib/store/script/)
// Nilai di sini menang atas data tersimpan. Stok (.addstok) tidak terpengaruh.
global.storeProducts = {
    "sc-kaguya":   { name: "Script Bot Kaguya MD",        price: 25000,  cat: "script", file: "Kaguya-MD.zip", desc: "Script bot WhatsApp multi device, fitur lengkap (RPG, download, sticker, AI, grup, store, dll)." },
    "sc-selfbot":  { name: "Script Selfbot WhatsApp",     price: 15000,  cat: "script", file: "Self-Bot.zip",  desc: "Script selfbot ringan untuk akun pribadi." },
    "sc-base":     { name: "Script Base WhatsApp",        price: 35000,  cat: "script", file: "Base-Bot.zip",  desc: "Script base bot ringan cocok untuk pemula atau yang baru belajar." },
    "web-api":     { name: "Source Website REST API",     price: 50000,  cat: "web",    desc: "Source code website dokumentasi REST API (login, docs endpoint, profil, changelog)." },
    "web-toko":    { name: "Source Website Toko Digital", price: 85000,  cat: "web",    desc: "Source code website toko produk digital dengan katalog dan checkout." },
    "web-porto":   { name: "Source Website Portofolio",   price: 50000,  cat: "web",    desc: "Source code website portofolio satu halaman, responsif." },
    "jasa-bot":    { name: "Jasa Pembuatan Bot",          price: 50000,  cat: "jasa",   desc: "Bot WhatsApp sesuai kebutuhanmu. Detail dibahas lewat chat setelah order." },
    "jasa-web":    { name: "Jasa Pembuatan Website",      price: 100000, cat: "jasa",   desc: "Website sesuai kebutuhanmu. Detail dibahas lewat chat setelah order." },
    "jasa-recode": { name: "Jasa Recode & Fix Script",    price: 10000,  cat: "jasa",   desc: "Perbaikan error, penyesuaian fitur, atau pindah base script." }
}

// ═══════════════ VPS DIGITALOCEAN ═══════════════
// Token: cloud.digitalocean.com/account/api/tokens (Read & Write)
// Akses: owner, Reseller Panel ke atas, atau nomor di sellers / ownerPanels
global.digitalocean = {
    token: "",
    region: "sgp1",
    sellers: [],                // ["628xxx"]
    ownerPanels: [],            // ["628xxx"]
    // image: "ubuntu-22-04-x64",

    // paket = command (.vps1g1c <host>)
    plans: {
        vps1g1c: { size: "s-1vcpu-1gb", ram: "1GB", cpu: "1 vCPU" },
        vps2g1c: { size: "s-1vcpu-2gb", ram: "2GB", cpu: "1 vCPU" },
        vps2g2c: { size: "s-2vcpu-2gb", ram: "2GB", cpu: "2 vCPU" },
        vps4g2c: { size: "s-2vcpu-4gb", ram: "4GB", cpu: "2 vCPU" },
        vps8g4c: { size: "s-4vcpu-8gb", ram: "8GB", cpu: "4 vCPU" }
    }
}

// ═══════════════ PANEL PTERODACTYL ═══════════════
// plta = Application API (ptla_...) | pltc = Client API (ptlc_...)
global.panel = {
    // Server 1
    domain: "",                 // contoh: https://panel.domainmu.com
    plta: "",
    pltc: "",
    egg: 15,
    nest: 5,
    node: 1,
    location: 1,
    docker: "ghcr.io/parkervcp/yolks:nodejs_22",

    // Server 2 (opsional) → .srv21gb, .cadmin2
    domain2: "",
    plta2: "",
    pltc2: "",
    egg2: 15,
    nest2: 5,
    node2: 1,
    location2: 1,
    docker2: "ghcr.io/parkervcp/yolks:nodejs_22",

    // info toko di kartu & struk
    store: {
        name: "YannRzy Panel",
        web: "",
        contact: "",            // contoh: wa.me/628xxxxxxxxxx
        expired: "1 bulan",
        garansi: "15 hari",
        email: "panel.local",   // email akun: username@<ini>
        terms: [
            "Dilarang memakai script DDoS",
            "Dilarang menambah egg tanpa izin pemilik",
            "Dilarang menyalakan 2FA / membuat rusuh",
            "Dilarang menghapus akun admin",
            "Dilarang mengintip / mencuri / mengganti script",
            "Pelanggaran = blacklist dan hukuman lainnya",
            "Simpan data ini sebaik mungkin"
        ]
    },

    // paket = command (.1gb, .2gb, ...) | ram & disk MB, cpu %, 0 = unlimited
    // opsional price (rupiah) → penjualan masuk omset (.panelrekap) & ledger toko
    plans: {
        "1gb":  { ram: 1050,  disk: 3050,  cpu: 30 },
        "2gb":  { ram: 2070,  disk: 2070,  cpu: 60 },
        "3gb":  { ram: 3090,  disk: 3090,  cpu: 90 },
        "4gb":  { ram: 4110,  disk: 4110,  cpu: 120 },
        "5gb":  { ram: 5130,  disk: 5130,  cpu: 150 },
        "6gb":  { ram: 6050,  disk: 6050,  cpu: 180 },
        "7gb":  { ram: 7050,  disk: 7050,  cpu: 210 },
        "8gb":  { ram: 8050,  disk: 8050,  cpu: 240 },
        "9gb":  { ram: 9050,  disk: 9050,  cpu: 270 },
        "10gb": { ram: 10050, disk: 10050, cpu: 300 },
        "unli": { ram: 0,     disk: 0,     cpu: 0 }
    },

    onlyGroup: false            // true = jualan hanya di grup
}

// ═══════════════ AUTO RELOAD ═══════════════
let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
    unwatchFile(file)
    console.log(chalk.redBright("Update config.js"))
    import(`${file}?update=${Date.now()}`)
})
