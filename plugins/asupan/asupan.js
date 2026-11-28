// Fitur asupan/asupan — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("asupan/asupan", {
  "name": "asupan",
  "command": [
    "asupan",
    "asupanrandom"
  ],
  "category": "asupan",
  "desc": "Random video asupan",
  "usage": ".asupan",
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
