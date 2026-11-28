// Fitur owner/addlimitall — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/addlimitall", {
  "name": "addenergiall",
  "command": [
    "addenergiall",
    "addenergianall",
    "bonusenergiall"
  ],
  "category": "owner",
  "desc": "Menambahkan limit/energi ke semua member grup",
  "usage": ".addenergiall <jumlah>",
  "owner": true,
  "group": true,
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
