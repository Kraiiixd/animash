// Fitur game/minecraft — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("game/minecraft", {
  "name": "mct",
  "command": [
    "mct",
    "minecraft"
  ],
  "category": "game",
  "desc": "Minecraft - Mining & Crafting Game",
  "usage": ".mct <command>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
