// Fitur fun/fuckmylife — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/fuckmylife", {
  "name": "fuckmylife",
  "command": [
    "fuckmylife",
    "fml"
  ],
  "category": "fun",
  "desc": "Random FML story",
  "usage": ".fuckmylife",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [
      "neoxr"
    ],
    "scrapers": [],
    "assets": []
  }
})
