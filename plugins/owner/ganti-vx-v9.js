// Fitur owner/ganti-vx-v9 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v9", {
  "name": "ganti-vx-v9.jpg",
  "command": [
    "ganti-vx-v9.jpg",
    "gantivxv9",
    "setvxv9"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v9.jpg (thumbnail welcome)",
  "usage": ".ganti-vx-v9.jpg (reply/kirim gambar atau URL)",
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
