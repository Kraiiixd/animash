// Fitur owner/addpartner — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/addpartner", {
  "name": "addpartner",
  "command": [
    "addpartner",
    "delpartner",
    "listpartner"
  ],
  "category": "owner",
  "desc": "Kelola daftar partner bot",
  "usage": ".addpartner <nomor/@tag> [hari]\\n.delpartner <nomor/@tag>\\n.listpartner\\n.cekpartner <nomor/@tag>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
