// Fitur fun/sulap — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/sulap", {
  "name": "sulap",
  "command": [
    "sulap",
    "magic",
    "magictrick"
  ],
  "category": "fun",
  "desc": "Pertunjukan sulap - kick member secara dramatis",
  "usage": ".sulap",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": true,
  "cooldown": 60,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
