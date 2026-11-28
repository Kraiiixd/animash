// Fitur owner/ganti-vanxone-levelup — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-levelup", {
  "name": "ganti-vanxone-levelup.jpg",
  "command": [
    "ganti-vanxone-levelup-orbit.jpg",
    "gantivanxonelevelup-orbit",
    "setvanxonelevelup-orbit"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-levelup.jpg",
  "usage": ".ganti-vanxone-levelup.jpg (reply/kirim gambar)",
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
