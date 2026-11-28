// Fitur owner/ganti-vanxone-mp4 — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-mp4", {
  "name": "ganti-vanxone.mp4",
  "command": [
    "ganti-vanxone.mp4",
    "gantiourinvideo",
    "setourinvideo"
  ],
  "category": "owner",
  "desc": "Ganti video × - vanXone </>.mp4",
  "usage": ".ganti-vanxone.mp4 (reply/kirim video)",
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
