// Fitur owner/ganti-vanxone-v8 — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/ganti-vanxone-v8", {
  "name": "ganti-vanxone-v8.jpg",
  "command": [
    "ganti-vanxone-v8-zenith.jpg",
    "gantivanxonev8",
    "setvanxonev8"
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
