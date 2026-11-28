// Fitur rpg/petshop — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/petshop", {
  "name": "petshop",
  "command": [
    "petshop",
    "tokopet",
    "buypet",
    "belipet"
  ],
  "category": "rpg",
  "desc": "Beli pet dari toko",
  "usage": ".petshop <buy> <pet>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
