// Fitur game/tebaknegara — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("game/tebaknegara", {
  "name": "tebaknegara",
  "command": [
    "tebaknegara",
    "tn",
    "guesscountry"
  ],
  "category": "game",
  "desc": "Tebak negara dari fakta menarik",
  "usage": ".tebaknegara",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
