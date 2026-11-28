// Fitur search/film — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/film", {
  "name": "film",
  "command": [
    "film",
    "movie",
    "nonton",
    "lk21"
  ],
  "category": "search",
  "desc": "Cari film dan nonton online",
  "usage": ".film <judul>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [
      "neoxr"
    ],
    "scrapers": [],
    "assets": []
  }
})
