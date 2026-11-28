// Fitur clan/clancreate — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("clan/clancreate", {
  "name": "clancreate",
  "command": [
    "clancreate",
    "createclan",
    "guildcreate"
  ],
  "category": "rpg",
  "desc": "Buat clan baru",
  "usage": ".clancreate <nama>",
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
