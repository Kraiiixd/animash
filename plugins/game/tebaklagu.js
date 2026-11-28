// Fitur game/tebaklagu — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("game/tebaklagu", {
  "name": "tebaklagu",
  "command": [
    "tl",
    "guesssong"
  ],
  "category": "game",
  "desc": "Tebak judul lagu dari potongan lirik",
  "usage": ".tebaklagu",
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
