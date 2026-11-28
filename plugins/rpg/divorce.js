// Fitur rpg/divorce — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/divorce", {
  "name": "divorce",
  "command": [
    "divorce",
    "pisah"
  ],
  "category": "rpg",
  "desc": "Bercerai dari pasangan",
  "usage": ".divorce",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 60,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
