// Fitur owner/addpremgc — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/addpremgc", {
  "name": "addpremgc",
  "command": [
    "addpremgc",
    "addgcprem",
    "premgc",
    "addpremiumgc"
  ],
  "category": "owner",
  "desc": "Jadikan grup premium (semua member bisa pakai fitur premium)",
  "usage": ".addpremgc <link/id grup> <durasi>\n.addpremgc <durasi> (di dalam grup)",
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
