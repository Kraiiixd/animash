// Fitur game/1v1 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("game/1v1", {
  "name": "1v1",
  "command": [
    "1v1",
    "tantang1v1"
  ],
  "category": "game",
  "desc": "Tantang player lain duel 1v1 CS Elite Free Fire",
  "usage": ".1v1 @lawan [nickFF]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
