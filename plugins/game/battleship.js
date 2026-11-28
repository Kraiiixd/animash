// Fitur game/battleship — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("game/battleship", {
  "name": "battleship",
  "command": [
    "bs"
  ],
  "category": "game",
  "desc": "Battleship 2 pemain dalam 1 perangkat.",
  "usage": ".battleship",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
