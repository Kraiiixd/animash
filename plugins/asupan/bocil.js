// Fitur asupan/bocil — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("asupan/bocil", {
  "name": "bocil",
  "command": [
    "bocil",
    "bocilvid"
  ],
  "category": "asupan",
  "desc": "Video bocil",
  "usage": ".bocil",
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
