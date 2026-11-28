// Fitur game/zonic — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("game/zonic", {
  "name": "zonic",
  "command": [
    "zonic",
    "sonicvanxone"
  ],
  "category": "game",
  "desc": "ZONIC Speed Adventure - Dual Platforms Edition",
  "usage": ".zonic",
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
