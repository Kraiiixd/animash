// Fitur owner/ganti-vanxone-demote — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-demote", {
  "name": "ganti-vanxone-demote.jpg",
  "command": [
    "ganti-vanxone-demote-orbit.jpg",
    "gantivanxonedemote-orbit",
    "setvanxonedemote-orbit"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-demote.jpg",
  "usage": ".ganti-vanxone-demote.jpg (reply/kirim gambar)",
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
