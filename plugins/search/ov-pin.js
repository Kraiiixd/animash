// Fitur engine3/search/pin — kode inti di engine/engine3 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine3').plugin("search/pin", {
  "name": "pin",
  "command": [
    "pinsearch",
    "pinterestsearch",
    "pins"
  ],
  "category": "search",
  "desc": "Cari gambar di Pinterest (album)",
  "usage": ".pin <query>",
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
  },
  "override": true
})
