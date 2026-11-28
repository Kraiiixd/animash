// Fitur owner/ganti-vanxone-mp4 — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("owner/ganti-vanxone-mp4", {
  "name": "ganti-vanxone.mp4",
  "command": [
    "ganti-vanxone-orbit.mp4",
    "gantivanxonevideo-orbit",
    "setvanxonevideo-orbit"
  ],
  "category": "owner",
  "desc": "Ganti video × - vanXone </>.mp4",
  "usage": ".ganti-vanxone.mp4 (reply/kirim video)",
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
