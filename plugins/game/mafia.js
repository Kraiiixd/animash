// Fitur game/mafia — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("game/mafia", {
  "name": "mafia",
  "command": [
    "mafia",
    "mafiagame",
    "mafgame"
  ],
  "category": "game",
  "desc": "Game Mafia seru! Solo vs bot atau multiplayer di grup (min 4 orang)",
  "usage": ".mafia [join|start|stop|solo|vote|kill|save|check|status]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
