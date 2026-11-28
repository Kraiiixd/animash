// Fitur owner/getfiledb — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/getfiledb", {
  "name": "getfiledb",
  "command": [
    "getfiledb",
    "dbget",
    "ambildb"
  ],
  "category": "owner",
  "desc": "Ambil file JSON dari database",
  "usage": ".getfiledb [namafile] [folder]",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
