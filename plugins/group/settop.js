// Fitur group/settop — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/settop", {
  "name": "settop",
  "command": [
    "settop",
    "topvariant",
    "topstyle"
  ],
  "category": "group",
  "desc": "Mengatur variant tampilan top 5",
  "usage": ".settop <classic|table>",
  "owner": true,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
