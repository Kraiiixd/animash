// Fitur fun/dimana — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/dimana", {
  "name": "dimana",
  "command": [
    "dimana",
    "where",
    "mana"
  ],
  "category": "fun",
  "desc": "Tanya bot dimana sesuatu",
  "usage": ".dimana <pertanyaan>",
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
