// Fitur owner/ganti-vx-v10 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v10", {
  "name": "ganti-vx-v10.jpg",
  "command": [
    "ganti-vx-v10.jpg",
    "gantivxv10",
    "setvxv10"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v10.jpg",
  "usage": ".ganti-vx-v10.jpg (reply/kirim gambar atau URL)",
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
