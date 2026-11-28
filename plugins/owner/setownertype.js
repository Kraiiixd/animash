// Fitur owner/setownertype — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/setownertype", {
  "name": "setownertype",
  "command": [
    "setownertype",
    "ownertype",
    "ownervariant",
    "ownerstyle"
  ],
  "category": "owner",
  "desc": "Mengatur variant tampilan owner message",
  "usage": ".setownertype",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
