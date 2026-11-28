// Fitur owner/ganti-vx — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx", {
  "name": "ganti-vx.jpg",
  "command": [
    "ganti-vx.jpg",
    "gantivx",
    "setvx"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx.jpg (thumbnail menu)",
  "usage": ".ganti-vx.jpg (reply/kirim gambar atau URL)",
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
