// Fitur group/resettopaktif — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/resettopaktif", {
  "name": "resettopaktif",
  "command": [
    "resettopaktif",
    "resetactive",
    "resetleaderboard"
  ],
  "category": "group",
  "desc": "",
  "usage": ".resettopaktif",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
