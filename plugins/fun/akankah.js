// Fitur fun/akankah — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/akankah", {
  "name": "akankah",
  "command": [
    "akankah",
    "akan",
    "will"
  ],
  "category": "fun",
  "desc": "Tanya bot akankah sesuatu terjadi",
  "usage": ".akankah <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
