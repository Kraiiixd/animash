// Fitur owner/ganti-vx-v14 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v14", {
  "name": "ganti-vx-v14.jpg",
  "command": [
    "ganti-vx-v14.jpg",
    "gantivxv14",
    "setvxv14"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v14.jpg",
  "usage": ".ganti-vx-v14.jpg (reply/kirim gambar atau URL)",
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
