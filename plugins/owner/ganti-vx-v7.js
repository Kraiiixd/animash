// Fitur owner/ganti-vx-v7 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v7", {
  "name": "ganti-vx-v7.jpg",
  "command": [
    "ganti-vx-v7.jpg",
    "gantivxv7",
    "setvxv7"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v7.jpg",
  "usage": ".ganti-vx-v7.jpg (reply/kirim gambar atau URL)",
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
