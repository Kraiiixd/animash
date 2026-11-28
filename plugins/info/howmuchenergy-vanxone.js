// Fitur engine3/info/howmuchenergy — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("info/howmuchenergy", {
  "name": "howmuchenergy",
  "command": [
    "howmuchenergy"
  ],
  "category": "info",
  "desc": "Mengecek penggunaan energi banyak fitur sekaligus",
  "usage": ".howmuchenergy <nama_fitur1> <nama_fitur2> ...",
  "owner": false,
  "group": false,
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
