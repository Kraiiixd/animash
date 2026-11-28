// Fitur engine3/owner/addprem — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/addprem", {
  "name": "addprem",
  "command": [
    "setprem",
    "premlist"
  ],
  "category": "owner",
  "desc": "Kelola premium users",
  "usage": ".addprem <nomor/@tag> [hari]\n.delprem <nomor/@tag>\n.listprem\n.cekprem <nomor/@tag>",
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
