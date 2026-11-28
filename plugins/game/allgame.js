// Fitur game/allgame — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("game/allgame", {
  "name": "allgame",
  "command": [
    "allgame",
    "games"
  ],
  "category": "game",
  "desc": "Mainkan kumpulan mini-games interaktif HTML (Dino, Tic Tac Toe, Doom)",
  "usage": ".allgame",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
