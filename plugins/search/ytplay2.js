// Fitur search/ytplay2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("search/ytplay2", {
  "name": "ytplay2",
  "command": [
    "ytplay2",
    "ytp2",
    "ytplayer2"
  ],
  "category": "search",
  "desc": "Putar video YouTube dalam widget pemutar HTML interaktif (WebSocket)",
  "usage": ".ytplay2 <judul / link youtube>",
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
