// Fitur owner/dmsg2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/dmsg2", {
  "name": "dmsg2",
  "command": [
    "dmsg2",
    "delmsg2",
    "delother2"
  ],
  "category": "owner",
  "desc": "Menghapus pesan",
  "usage": ".dmsg2 (reply pesan)",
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
