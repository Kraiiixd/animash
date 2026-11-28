// Fitur search/play6 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("search/play6", {
  "name": "play6",
  "command": [
    "play6",
    "p6",
    "ytplay6"
  ],
  "category": "search",
  "desc": "Cari lagu di YouTube, pilih MP3 atau MP4 lewat tombol - versi 6",
  "usage": ".play6 <judul lagu / link YouTube>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
