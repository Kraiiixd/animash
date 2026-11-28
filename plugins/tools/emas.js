// Fitur tools/emas — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/emas", {
  "name": "emas",
  "command": [
    "emas",
    "gold",
    "hargaemas",
    "antam"
  ],
  "category": "tools",
  "desc": "Harga emas Antam dan grafik historis",
  "usage": ".emas",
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
