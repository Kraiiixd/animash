// Fitur fun/senja — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/senja", {
  "name": "senja",
  "command": [
    "senja",
    "katacinta",
    "romanticquotes"
  ],
  "category": "fun",
  "desc": "Random kata-kata senja/romantis",
  "usage": ".senja",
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
