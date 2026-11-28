// Fitur game/speedydash — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("game/speedydash", {
  "name": "speedydash",
  "command": [
    "speedydash",
    "speedydashgame"
  ],
  "category": "game",
  "desc": "Main game endless runner Speedy Dash langsung di chat, kumpulin ring dan hindari musuh",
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
