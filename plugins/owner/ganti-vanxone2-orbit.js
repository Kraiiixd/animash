// Fitur owner/ganti-vanxone2 — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone2", {
  "name": "ganti-vanxone2.jpg",
  "command": [
    "ganti-vanxone2-orbit.jpg",
    "gantivanxone2-orbit",
    "setvanxone2-orbit"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone2.jpg",
  "usage": ".ganti-vanxone2.jpg (reply/kirim gambar)",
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
