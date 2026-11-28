// Fitur owner/ganti-vx-winner — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-winner", {
  "name": "ganti-vx-winner.jpg",
  "command": [
    "ganti-vx-winner.jpg",
    "gantivxwinner",
    "setvxwinner"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-winner.jpg (thumbnail game winner)",
  "usage": ".ganti-vx-winner.jpg (reply/kirim gambar atau URL)",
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
