// Fitur owner/ganti-vx2 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx2", {
  "name": "ganti-vx2.jpg",
  "command": [
    "ganti-vx2.jpg",
    "gantivx2",
    "setvx2"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx2.jpg",
  "usage": ".ganti-vx2.jpg (reply/kirim gambar atau URL)",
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
