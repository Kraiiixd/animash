// Fitur game/sambungkata — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("game/sambungkata", {
  "name": "sambungkata",
  "command": [
    "sambkata",
    "sw",
    "wordchain"
  ],
  "category": "game",
  "desc": "Sambung kata dari huruf terakhir kata sebelumnya",
  "usage": "",
  "owner": false,
  "group": true,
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
