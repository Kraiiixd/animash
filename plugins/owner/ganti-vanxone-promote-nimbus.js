// Fitur owner/ganti-vanxone-promote — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-promote", {
  "name": "ganti-vanxone-promote.jpg",
  "command": [
    "ganti-vanxone-promote.jpg",
    "gantiourinpromote",
    "setourinpromote"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-promote.jpg",
  "usage": ".ganti-vanxone-promote.jpg (reply/kirim gambar)",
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
