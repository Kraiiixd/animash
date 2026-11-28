// Fitur owner/ganti-vanxone-v8 — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-v8", {
  "name": "ganti-vanxone-v8.jpg",
  "command": [
    "ganti-vanxone-v8-orbit.jpg",
    "gantivanxonev8-orbit",
    "setvanxonev8-orbit"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-v8.jpg (thumbnail welcome)",
  "usage": ".ganti-vanxone-v8.jpg (reply/kirim gambar)",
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
