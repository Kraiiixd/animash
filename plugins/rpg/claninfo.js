// Fitur clan/claninfo — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("clan/claninfo", {
  "name": "claninfo",
  "command": [
    "claninfo",
    "infoclan",
    "myclan",
    "guildinfo"
  ],
  "category": "rpg",
  "desc": "Lihat info clan",
  "usage": ".claninfo [clan_id]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
