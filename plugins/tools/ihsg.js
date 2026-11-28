// Fitur tools/ihsg — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/ihsg", {
  "name": "ihsg",
  "command": [
    "ihsg",
    "saham",
    "idx",
    "bursa"
  ],
  "category": "tools",
  "desc": "Grafik dan info IHSG terkini",
  "usage": ".ihsg",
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
