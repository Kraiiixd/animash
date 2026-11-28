// Fitur owner/setreply — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/setreply", {
  "name": "setreply",
  "command": [
    "setreply",
    "replyvariant",
    "replystyle"
  ],
  "category": "owner",
  "desc": "Mengatur variant tampilan reply",
  "usage": ".setreply <v1-v11>",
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
