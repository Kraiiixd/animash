// Fitur fun/gachanasip — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("fun/gachanasip", {
  "name": "gachanasip",
  "command": [
    "gachanasip"
  ],
  "category": "fun",
  "desc": "Random nasip / hoki / keberuntungan buat user",
  "usage": ".gachanasip",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
