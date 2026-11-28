// Fitur game/pixzo — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("game/pixzo", {
  "name": "pixzo",
  "command": [
    "pixzo"
  ],
  "category": "game",
  "desc": "PIXEL MAZE",
  "usage": ".pixzo",
  "owner": false,
  "group": true,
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
