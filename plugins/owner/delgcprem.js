// Fitur owner/delgcprem — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/delgcprem", {
  "name": "delgcprem",
  "command": [
    "delgcprem",
    "delpremgc",
    "hapusgcprem",
    "removegcprem"
  ],
  "category": "owner",
  "desc": "Hapus premium dari grup",
  "usage": ".delgcprem <link/id grup/nomor list>\n.delgcprem (di dalam grup)",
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
