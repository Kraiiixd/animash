// Fitur owner/systemstats — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/systemstats", {
  "name": "systemstats",
  "command": [
    "systemstats",
    "sysstats",
    "healthbot",
    "cekbersih"
  ],
  "category": "owner",
  "desc": "Dashboard lengkap: memory, temp cleaner, pruner, jadibot, database, dan cache",
  "usage": ".systemstats",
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
