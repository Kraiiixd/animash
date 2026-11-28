// Fitur downloader/tiktokstiker — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("downloader/tiktokstiker", {
  "name": "tiktokstiker",
  "command": [
    "tiktokstiker",
    "ttstiker",
    "ttsticker",
    "tiktoksticker",
    "stikertt"
  ],
  "category": "downloader",
  "desc": "Ambil stiker dari komentar video TikTok lalu kirim sebagai sticker pack (via API Cloud)",
  "usage": ".tiktokstiker <url_tiktok> [jumlah 1-20]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
