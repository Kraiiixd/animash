// Fitur owner/sampahv2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/sampahv2", {
  "name": "sampahv2",
  "command": [
    "sampahv2",
    "sampah2",
    "cleartempv2",
    "deltempv2"
  ],
  "category": "owner",
  "desc": "Bersihkan semua folder temp (temp/, tmp/, storage/temp/) sekaligus, aman dari file yang lagi dipakai",
  "usage": ".sampahv2 [force]",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
