// Fitur sticker/albumpack — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("sticker/albumpack", {
  "name": "albumpack",
  "command": [
    "albumpack",
    "albumtopack",
    "apack"
  ],
  "category": "sticker",
  "desc": "Kirim album foto (banyak foto sekaligus) lalu jadikan satu sticker pack native",
  "usage": ".albumpack namapack|deskripsi",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
