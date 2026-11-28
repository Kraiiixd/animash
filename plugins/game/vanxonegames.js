// Fitur game/vanxonegames — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("game/vanxonegames", {
  "name": "vanxonegames",
  "command": [
    "vanxonegames",
    "vanxonegames2",
    "vanxonegame",
    "minigames"
  ],
  "category": "game",
  "desc": "Kumpulan mini game AI Rich: Dino Runner, Tic Tac Toe, dan Doom",
  "usage": ".vanxonegames",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 2,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
