// Fitur owner/ganti-vanxone-rules — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-rules", {
  "name": "ganti-vanxone-rules.jpg",
  "command": [
    "ganti-vanxone-rules.jpg",
    "gantirules",
    "setourinrules"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-rules.jpg (thumbnail rules)",
  "usage": ".ganti-vanxone-rules.jpg (reply/kirim gambar)",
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
