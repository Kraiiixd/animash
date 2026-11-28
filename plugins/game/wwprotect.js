// Fitur game/wwprotect — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("game/wwprotect", {
  "name": "wwprotect",
  "command": [
    "wwprotect",
    "protect",
    "guardian",
    "wpr"
  ],
  "category": "game",
  "desc": "Guardian night action - Protect target",
  "usage": ".wwprotect <nomor>",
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
