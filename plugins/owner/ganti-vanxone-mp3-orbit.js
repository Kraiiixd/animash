// Fitur owner/ganti-vanxone-mp3 — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-mp3", {
  "name": "ganti-vanxone.mp3",
  "command": [
    "ganti-vanxone-orbit.mp3",
    "gantivanxoneaudio-orbit",
    "setvanxoneaudio-orbit"
  ],
  "category": "owner",
  "desc": "Ganti audio × - vanXone </>.mp3",
  "usage": ".ganti-vanxone.mp3 (reply/kirim audio)",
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
