// Fitur clan/clanleave — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("clan/clanleave", {
  "name": "clanleave",
  "command": [
    "clanleave",
    "leaveclan",
    "guildleave"
  ],
  "category": "rpg",
  "desc": "Keluar dari clan",
  "usage": ".clanleave",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
