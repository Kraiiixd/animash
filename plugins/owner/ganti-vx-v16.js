// Fitur owner/ganti-vx-v16 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v16", {
  "name": "ganti-vx-v16.jpg",
  "command": [
    "ganti-vx-v16.jpg",
    "gantivxv16",
    "setvxv16"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v16.jpg",
  "usage": ".ganti-vx-v16.jpg (reply/kirim gambar atau URL)",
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
