// Fitur rpg/nulis — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/nulis", {
  "name": "nulis",
  "command": [
    "nulis",
    "author",
    "wattpad"
  ],
  "category": "rpg",
  "desc": "Nulis cerpen atau artikel untuk dapet royalti",
  "usage": ".nulis",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 120,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
