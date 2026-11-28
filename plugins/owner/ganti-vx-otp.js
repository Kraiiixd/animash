// Fitur owner/ganti-vx-otp — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-otp", {
  "name": "ganti-vx-otp.jpg",
  "command": [
    "ganti-vx-otp.jpg",
    "gantivxotp",
    "setvxotp"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-otp.jpg",
  "usage": ".ganti-vx-otp.jpg (reply/kirim gambar atau URL)",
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
