// Fitur owner/ganti-vx3 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx3", {
  "name": "ganti-vx3.jpg",
  "command": [
    "ganti-vx3.jpg",
    "gantivx3",
    "setvx3"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx3.jpg",
  "usage": ".ganti-vx3.jpg (reply/kirim gambar atau URL)",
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
