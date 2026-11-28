// Fitur owner/listvip — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/listvip", {
  "name": "listvip",
  "command": [
    "listvip",
    "viplist",
    "daftarvip"
  ],
  "category": "owner",
  "desc": "Lihat daftar semua VIP aktif",
  "usage": ".listvip",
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
