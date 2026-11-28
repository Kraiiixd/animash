// Fitur game/mobastrategi — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("game/mobastrategi", {
  "name": "mobastrategi",
  "command": [
    "mobastrategi",
    "moba",
    "battlestrategi",
    "mobastra"
  ],
  "category": "game",
  "desc": "Tebak skill terbaik dalam situasi battle MOBA!",
  "usage": "",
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
