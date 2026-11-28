// Fitur economy/nguli — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("economy/nguli", {
  "name": "vanxone-nguli",
  "command": [
    "vanxone-nguli"
  ],
  "category": "rpg",
  "desc": "Klaim upah nguli +10 limit dari × - vanXone </>",
  "usage": ".nguli",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
