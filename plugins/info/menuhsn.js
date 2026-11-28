// Fitur main/menuhsn — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("main/menuhsn", {
  "name": "menuhsn",
  "command": [
    "menuhsn",
    "mh",
    "category",
    "hsn"
  ],
  "category": "info",
  "desc": "Menampilkan commands dalam kategori tertentu",
  "usage": ".menuhsn <kategori>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
