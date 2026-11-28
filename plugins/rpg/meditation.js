// Fitur rpg/meditation — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/meditation", {
  "name": "meditation",
  "command": [
    "meditation",
    "rest",
    "istirahat"
  ],
  "category": "rpg",
  "desc": "Istirahat untuk pulihkan HP dan stamina",
  "usage": ".meditation",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 600,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
