// Fitur owner/settqto — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/settqto", {
  "name": "settqto",
  "command": [
    "settqto",
    "settq",
    "tqtoset"
  ],
  "category": "owner",
  "desc": "Mengatur tampilan tqto",
  "usage": ".settqto <v1/v2>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
