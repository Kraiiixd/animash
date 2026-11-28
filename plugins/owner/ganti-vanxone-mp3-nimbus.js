// Fitur owner/ganti-vanxone-mp3 — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-mp3", {
  "name": "ganti-vanxone.mp3",
  "command": [
    "ganti-vanxone.mp3",
    "gantiourinaudio",
    "setourinaudio"
  ],
  "category": "owner",
  "desc": "Ganti audio × - vanXone </>.mp3",
  "usage": ".ganti-vanxone.mp3 (reply/kirim audio)",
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
