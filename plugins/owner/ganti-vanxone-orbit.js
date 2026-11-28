// Fitur owner/ganti-vanxone — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone", {
  "name": "ganti-vanxone.jpg",
  "command": [
    "ganti-vanxone-orbit.jpg",
    "gantivanxone-orbit",
    "setvanxone-orbit"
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
