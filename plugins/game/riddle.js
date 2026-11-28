// Fitur game/riddle — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("game/riddle", {
  "name": "riddle",
  "command": [
    "rd",
    "tebaktebak",
    "riddles"
  ],
  "category": "game",
  "desc": "Riddle/tebak-tebakan",
  "usage": "",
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
