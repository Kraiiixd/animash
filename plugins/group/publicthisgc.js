// Fitur group/publicthisgc — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/publicthisgc", {
  "name": "publicthisgc",
  "command": [
    "publicthisgc",
    "publicgc",
    "publicgroup",
    "publicthisgroup"
  ],
  "category": "group",
  "desc": "Aktifkan mode public hanya di grup ini",
  "usage": ".publicthisgc",
  "owner": true,
  "group": true,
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
