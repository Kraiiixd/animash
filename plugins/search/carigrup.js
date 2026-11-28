// Fitur search/carigrup — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/carigrup", {
  "name": "carigrup",
  "command": [
    "searchgrup",
    "findgrup",
    "grupwa"
  ],
  "category": "search",
  "desc": "Cari grup WhatsApp berdasarkan keyword",
  "usage": ".carigrup <keyword>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
