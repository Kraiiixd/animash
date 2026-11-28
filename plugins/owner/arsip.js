// Fitur owner/arsip — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/arsip", {
  "name": "arsip",
  "command": [
    "arsip",
    "archive"
  ],
  "category": "owner",
  "desc": "Arsipkan/buka arsip chat",
  "usage": ".arsip <nomor/reply> atau .arsip buka <nomor>",
  "owner": true,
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
