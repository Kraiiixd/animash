// Fitur tools/keripto — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/keripto", {
  "name": "keripto",
  "command": [
    "keripto"
  ],
  "category": "tools",
  "desc": "Menampilkan harga crypto real-time dari TradingView",
  "usage": ".crypto",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
