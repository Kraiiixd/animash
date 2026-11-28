// Fitur owner/ganti-vanxone-winner — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-winner", {
  "name": "ganti-vanxone-winner.jpg",
  "command": [
    "ganti-vanxone-winner.jpg",
    "gantiourinwinner",
    "setourinwinner"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-winner.jpg (thumbnail game winner)",
  "usage": ".ganti-vanxone-winner.jpg (reply/kirim gambar)",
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
