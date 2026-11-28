// Fitur engine1/download/komikindo — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/komikindo", {
  "name": "komikindo",
  "command": [
    "komikindo",
    "komikindo2",
    "kmk"
  ],
  "category": "download",
  "desc": "Cari dan download komik dari Komikindo sebagai PDF",
  "usage": ".komikindo <judul/url>",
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
  },
  "override": true
})
