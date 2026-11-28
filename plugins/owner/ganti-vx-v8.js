// Fitur owner/ganti-vx-v8 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v8", {
  "name": "ganti-vx-v8.jpg",
  "command": [
    "ganti-vx-v8.jpg",
    "gantivxv8",
    "setvxv8"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v8.jpg (thumbnail welcome)",
  "usage": ".ganti-vx-v8.jpg (reply/kirim gambar atau URL)",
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
