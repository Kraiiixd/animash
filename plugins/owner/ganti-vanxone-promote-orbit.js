// Fitur owner/ganti-vanxone-promote — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-promote", {
  "name": "ganti-vanxone-promote.jpg",
  "command": [
    "ganti-vanxone-promote-orbit.jpg",
    "gantivanxonepromote-orbit",
    "setvanxonepromote-orbit"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-promote.jpg",
  "usage": ".ganti-vanxone-promote.jpg (reply/kirim gambar)",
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
