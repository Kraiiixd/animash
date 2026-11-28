// Fitur owner/ganti-vanxone — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone", {
  "name": "ganti-vanxone.jpg",
  "command": [
    "ganti-vanxone.jpg",
    "gantiourin",
    "setourin"
  ],
  "category": "owner",
  "desc": "Ganti gambar × - vanXone </>.jpg (thumbnail menu)",
  "usage": ".ganti-vanxone.jpg (reply/kirim gambar)",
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
