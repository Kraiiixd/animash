// Fitur owner/gantilinlsaluran — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/gantilinlsaluran", {
  "name": "gantilinksaluran",
  "command": [
    "gantilinksaluran",
    "setlinksaluran"
  ],
  "category": "owner",
  "desc": "Mengganti semua link saluran di SC",
  "usage": ".gantilinksaluran|link",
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
