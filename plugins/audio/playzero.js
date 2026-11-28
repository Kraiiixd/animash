// Fitur music/playzero — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("music/playzero", {
  "name": "play-zero",
  "command": [
    "play-zero",
    "playzero",
    "pz",
    "lagu"
  ],
  "category": "audio",
  "desc": "Download & putar audio dari YouTube langsung (tanpa API)",
  "usage": ".play-zero <judul lagu>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 15,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
