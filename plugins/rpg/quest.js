// Fitur rpg/quest — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/quest", {
  "name": "quest",
  "command": [
    "misi",
    "mission",
    "bounty"
  ],
  "category": "rpg",
  "desc": "Ambil quest harian untuk reward bonus",
  "usage": ".quest",
  "owner": false,
  "group": false,
  "private": false,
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
