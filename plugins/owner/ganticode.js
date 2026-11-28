// Fitur owner/ganticode — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganticode", {
  "name": "ganticode",
  "command": [
    "ganticode",
    "replaceplugin",
    "updateplugin",
    "gantiplugin",
    "gc"
  ],
  "category": "owner",
  "desc": "Ganti code plugin yang sudah ada",
  "usage": ".ganticode [namafile] [folder]",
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
