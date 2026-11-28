// Fitur owner/ganti-vanxone-winner — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/ganti-vanxone-winner", {
  "name": "ganti-vanxone-winner.jpg",
  "command": [
    "ganti-vanxone-winner-zenith.jpg",
    "gantivanxonewinner",
    "setvanxonewinner"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-winner.jpg (thumbnail game winner)",
  "usage": ".ganti-vanxone-winner.jpg (reply/kirim gambar)",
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
