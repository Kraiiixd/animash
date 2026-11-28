// Fitur owner/ganti-vanxone — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/ganti-vanxone", {
  "name": "ganti-vanxone.jpg",
  "command": [
    "ganti-vanxone-zenith.jpg",
    "gantivanxone",
    "setvanxone"
  ],
  "category": "owner",
  "desc": "Ganti gambar × - vanXone </>.jpg (thumbnail menu)",
  "usage": ".ganti-vanxone.jpg (reply/kirim gambar)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
