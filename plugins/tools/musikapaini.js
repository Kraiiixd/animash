// Fitur tools/musikapaini — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("tools/musikapaini", {
  "name": "musikapaini",
  "command": [
    "musikapaini",
    "recognizemusic",
    "mai"
  ],
  "category": "tools",
  "desc": "Identifikasi lagu dari audio",
  "usage": ".musikapaini (reply audio)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 20,
  "energi": 2,
  "needs": {
    "apikeys": [
      "neoxr"
    ],
    "scrapers": [],
    "assets": []
  }
})
