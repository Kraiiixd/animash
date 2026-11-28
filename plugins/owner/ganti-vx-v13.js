// Fitur owner/ganti-vx-v13 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-v13", {
  "name": "ganti-vx-v13.jpg",
  "command": [
    "ganti-vx-v13.jpg",
    "gantivxv13",
    "setvxv13"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-v13.jpg",
  "usage": ".ganti-vx-v13.jpg (reply/kirim gambar atau URL)",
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
