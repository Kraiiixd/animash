// Fitur owner/ganti-vx-v12 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v12", {
  "name": "ganti-vx-v12.jpg",
  "command": [
    "ganti-vx-v12.jpg",
    "gantivxv12",
    "setvxv12"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v12.jpg",
  "usage": ".ganti-vx-v12.jpg (reply/kirim gambar atau URL)",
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
