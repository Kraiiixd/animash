// Fitur search/nerdfont — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/nerdfont", {
  "name": "dafont",
  "command": [
    "dafont",
    "nerdfont"
  ],
  "category": "search",
  "desc": "Cari font di DaFont",
  "usage": ".dafont <query>",
  "owner": false,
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
