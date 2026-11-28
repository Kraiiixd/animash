// Fitur owner/ganti-vanxone-winner — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-winner", {
  "name": "ganti-vanxone-winner.jpg",
  "command": [
    "ganti-vanxone-winner-orbit.jpg",
    "gantivanxonewinner-orbit",
    "setvanxonewinner-orbit"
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
