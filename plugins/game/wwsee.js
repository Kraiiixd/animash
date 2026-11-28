// Fitur game/wwsee — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("game/wwsee", {
  "name": "wwsee",
  "command": [
    "wwsee",
    "seer",
    "vision",
    "wse"
  ],
  "category": "game",
  "desc": "Seer night action - See target role",
  "usage": ".wwsee <nomor>",
  "owner": false,
  "group": false,
  "private": true,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
