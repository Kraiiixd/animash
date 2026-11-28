// Fitur rpg/heal — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/heal", {
  "name": "heal",
  "command": [
    "sembuh",
    "recover"
  ],
  "category": "rpg",
  "desc": "Pulihkan health dengan istirahat (gratis tapi lama)",
  "usage": ".heal",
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
