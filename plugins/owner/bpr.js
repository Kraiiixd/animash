// Fitur owner/bpr — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/bpr", {
  "name": "bpr",
  "command": ["bpr", "batchrelay", "batchprivate"],
  "category": "owner",
  "desc": "Kirim pesan private di dalam grup (user lain lihat placeholder)",
  "usage": ".bpr help",
  "owner": true,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": { "apikeys": [], "scrapers": [], "assets": [] }
})
