// Fitur tools/antide — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/antide", {
  "name": "antide",
  "command": [
    "antide",
    "ad",
    "recall"
  ],
  "category": "tools",
  "desc": "Memunculkan isi pesan asli (teks/gambar/video/sticker) yang sudah dihapus, diambil dari pesan orang yang me-reply pesan tersebut",
  "usage": ".antide (reply pesan orang yang me-reply pesan yang sudah dihapus)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
