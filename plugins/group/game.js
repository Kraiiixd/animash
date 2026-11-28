// Fitur group/game — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/game", {
  "name": "game",
  "command": [
    "game",
    "togglegame"
  ],
  "category": "group",
  "desc": "Mengaktifkan atau menonaktifkan fitur game di grup",
  "usage": ".game <on/off>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
