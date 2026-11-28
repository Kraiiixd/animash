// Fitur rpg/boss — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/boss", {
  "name": "boss",
  "command": [
    "boss",
    "raidboss",
    "bigboss"
  ],
  "category": "rpg",
  "desc": "Lawan boss untuk hadiah besar",
  "usage": ".boss",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 600,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
