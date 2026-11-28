// Fitur game/tebakml — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("other/tebakml", {
  "name": "tebakml",
  "command": [
    "tebakml",
    "tebakmobalegends",
    "tebakhero"
  ],
  "category": "game",
  "desc": "Tebak karakter Mobile Legends",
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
