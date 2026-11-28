// Fitur search/pixiv — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/pixiv", {
  "name": "pixiv",
  "command": [
    "pixiv",
    "pixivsearch",
    "caripixiv"
  ],
  "category": "search",
  "desc": "Cari artwork di Pixiv",
  "usage": ".pixiv <query>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [
      "neoxr"
    ],
    "scrapers": [],
    "assets": []
  }
})
