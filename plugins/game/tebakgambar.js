// Fitur game/tebakgambar — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("game/tebakgambar", {
  "name": "tebakgambar",
  "command": [
    "guessimage"
  ],
  "category": "game",
  "desc": "Tebak kata dari gambar",
  "usage": ".tebakgambar",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
