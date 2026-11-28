// Fitur game/tebakkalimat — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("game/tebakkalimat", {
  "name": "tebakkalimat",
  "command": [
    "tebakkalimat",
    "tkl",
    "peribahasa"
  ],
  "category": "game",
  "desc": "Tebak kata yang hilang dari peribahasa",
  "usage": ".tebakkalimat",
  "owner": false,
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
