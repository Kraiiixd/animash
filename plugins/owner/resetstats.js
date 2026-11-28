// Fitur owner/resetstats — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/resetstats", {
  "name": "resetstats",
  "command": [
    "resetstats",
    "resetstat",
    "clearstats"
  ],
  "category": "owner",
  "desc": "Reset statistik penggunaan command bot",
  "usage": ".resetstats",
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
