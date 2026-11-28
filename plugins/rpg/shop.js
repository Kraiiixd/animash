// Fitur rpg/shop — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/shop", {
  "name": "shop",
  "command": [
    "jual"
  ],
  "category": "rpg",
  "desc": "Beli dan jual item RPG",
  "usage": ".shop <buy/sell> <item> <jumlah>",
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
