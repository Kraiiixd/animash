// Fitur engine3/owner/capenergi — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/capenergi", {
  "name": "capenergi",
  "command": [
    "capenergi",
    "setenergi"
  ],
  "category": "owner",
  "desc": "Mengubah potongan energi banyak fitur sekaligus",
  "usage": ".capenergi <nama_fitur1> <nama_fitur2> ... <jumlah>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
