// Fitur owner/ganti-vanxone-goodbye — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-goodbye", {
  "name": "ganti-vanxone-goodbye.jpg",
  "command": [
    "ganti-vanxone-goodbye.jpg",
    "gantigoodbye",
    "setouringoodbye"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-goodbye.jpg (thumbnail goodbye)",
  "usage": ".ganti-vanxone-goodbye.jpg (reply/kirim gambar)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
