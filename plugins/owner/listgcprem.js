// Fitur owner/listgcprem — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/listgcprem", {
  "name": "listgcprem",
  "command": [
    "listgcprem",
    "listpremgc",
    "gcpremlist",
    "daftargcprem"
  ],
  "category": "owner",
  "desc": "Lihat daftar grup premium",
  "usage": ".listgcprem\n.listgcprem clean (hapus yang expired)",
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
