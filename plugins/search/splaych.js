// Fitur search/splaych — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("search/splaych", {
  "name": "splaych",
  "command": [
    "splaych",
    "spch",
    "spotifysaluran",
    "spoplaych"
  ],
  "category": "search",
  "desc": "Putar lagu Spotify ke saluran (convert opus)",
  "usage": ".splaych <judul lagu>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
