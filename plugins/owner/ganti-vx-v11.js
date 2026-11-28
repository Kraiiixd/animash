// Fitur owner/ganti-vx-v11 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v11", {
  "name": "ganti-vx-v11.jpg",
  "command": [
    "ganti-vx-v11.jpg",
    "gantivxv11",
    "setvxv11"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v11.jpg",
  "usage": ".ganti-vx-v11.jpg (reply/kirim gambar atau URL)",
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
