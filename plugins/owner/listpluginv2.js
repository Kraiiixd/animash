// Fitur owner/listpluginv2 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/listpluginv2", {
  "name": "listplugin",
  "command": [
    "listplugin",
    "listpl",
    "pluginlist2",
    "daftarplugin"
  ],
  "category": "owner",
  "desc": "Tampilkan semua plugin dalam folder tertentu secara detail",
  "usage": ".listplugin <folder>",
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
