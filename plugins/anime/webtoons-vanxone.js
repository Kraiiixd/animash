// Fitur engine1/anime/webtoons — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("anime/webtoons", {
  "name": "webtoons",
  "command": [
    "webtoons",
    "wt"
  ],
  "category": "anime",
  "desc": "Webtoons WA + PDF + kategori filter",
  "usage": ".webtoons search <judul> [original|canvas]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
