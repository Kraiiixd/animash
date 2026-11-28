// Fitur game/plane-youhu — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("game/plane-youhu", {
  "name": "plane-youhu",
  "command": [
    "plane-youhu",
    "plane",
    "spacerush"
  ],
  "category": "game",
  "desc": "Youhu Space Rush",
  "usage": ".plane",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
