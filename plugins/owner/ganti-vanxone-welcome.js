// Fitur owner/ganti-vanxone-welcome — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-welcome", {
  "name": "ganti-vanxone-welcome.jpg",
  "command": [
    "ganti-vanxone-welcome.jpg",
    "gantiwelcome",
    "setourinwelcome"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-welcome.jpg (thumbnail welcome)",
  "usage": ".ganti-vanxone-welcome.jpg (reply/kirim gambar)",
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
