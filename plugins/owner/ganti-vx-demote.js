// Fitur owner/ganti-vx-demote — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-demote", {
  "name": "ganti-vx-demote.jpg",
  "command": [
    "ganti-vx-demote.jpg",
    "gantivxdemote",
    "setvxdemote"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-demote.jpg",
  "usage": ".ganti-vx-demote.jpg (reply/kirim gambar atau URL)",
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
