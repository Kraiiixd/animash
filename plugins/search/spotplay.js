// Fitur search/spotplay — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/spotplay", {
  "name": "spotplay",
  "command": [
    "spotplay",
    "splay"
  ],
  "category": "search",
  "desc": "Putar musik dari Spotify",
  "usage": ".spotplay <query>",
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
