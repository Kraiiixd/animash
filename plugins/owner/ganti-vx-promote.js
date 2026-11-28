// Fitur owner/ganti-vx-promote — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-promote", {
  "name": "ganti-vx-promote.jpg",
  "command": [
    "ganti-vx-promote.jpg",
    "gantivxpromote",
    "setvxpromote"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-promote.jpg",
  "usage": ".ganti-vx-promote.jpg (reply/kirim gambar atau URL)",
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
