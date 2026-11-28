// Fitur fun/terima — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/terima", {
  "name": "terima",
  "command": [
    "accept",
    "yes"
  ],
  "category": "fun",
  "desc": "Menerima tembakan dari seseorang",
  "usage": ".terima @tag",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
