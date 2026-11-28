// Fitur group/delantilink — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/delantilink", {
  "name": "delantilink",
  "command": [
    "delantilink",
    "delalink",
    "delblocklink",
    "remantilink"
  ],
  "category": "group",
  "desc": "Menghapus link dari daftar antilink",
  "usage": ".delantilink <domain/pattern>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
