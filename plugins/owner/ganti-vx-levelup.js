// Fitur owner/ganti-vx-levelup — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-levelup", {
  "name": "ganti-vx-levelup.jpg",
  "command": [
    "ganti-vx-levelup.jpg",
    "gantivxlevelup",
    "setvxlevelup"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-levelup.jpg",
  "usage": ".ganti-vx-levelup.jpg (reply/kirim gambar atau URL)",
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
