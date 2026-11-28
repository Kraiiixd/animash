// Fitur search/animelink — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("search/animelink", {
  "name": "animelink",
  "command": [
    "animelink"
  ],
  "category": "search",
  "desc": "Handler untuk link download anime",
  "usage": "Internal command",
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
