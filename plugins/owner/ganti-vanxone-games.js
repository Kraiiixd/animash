// Fitur owner/ganti-vanxone-games — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-games", {
  "name": "ganti-vanxone-games.jpg",
  "command": [
    "ganti-vanxone-games.jpg",
    "gantigames",
    "setouringames"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-games.jpg (thumbnail games)",
  "usage": ".ganti-vanxone-games.jpg (reply/kirim gambar)",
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
