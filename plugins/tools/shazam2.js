// Fitur tools/shazam2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/shazam2", {
  "name": "shazam2",
  "command": [
    "shazam2",
    "shz",
    "shazamcloud",
    "kenallagu"
  ],
  "category": "tools",
  "desc": "Kenali lagu dari audio/video, cari lagu, dan lihat detail + lirik (Shazam)",
  "usage": ".shazam2 (reply audio) | .shazam2 search <judul> | .shazam2 track <id>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
