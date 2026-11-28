// Fitur owner/ganti-vanxone-demote — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-demote", {
  "name": "ganti-vanxone-demote.jpg",
  "command": [
    "ganti-vanxone-demote.jpg",
    "gantiourindemote",
    "setourindemote"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-demote.jpg",
  "usage": ".ganti-vanxone-demote.jpg (reply/kirim gambar)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
