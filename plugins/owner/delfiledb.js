// Fitur owner/delfiledb — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/delfiledb", {
  "name": "delfiledb",
  "command": [
    "delfiledb",
    "dbdel",
    "hapusdb"
  ],
  "category": "owner",
  "desc": "Hapus file JSON dari database",
  "usage": ".delfiledb [namafile] [folder]",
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
