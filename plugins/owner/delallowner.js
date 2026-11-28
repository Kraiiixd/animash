// Fitur owner/delallowner — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/delallowner", {
  "name": "delallowner",
  "command": [
    "delallowner",
    "hapusallowner",
    "delownerall",
    "clearowner",
    "resetowner"
  ],
  "category": "owner",
  "desc": "Hapus semua owner yang ditambahkan lewat .addowner",
  "usage": ".delallowner ya",
  "owner": true,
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
