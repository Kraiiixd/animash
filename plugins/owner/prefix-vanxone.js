// Fitur engine1/owner/prefix — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/prefix", {
  "name": "prefix",
  "command": [
    "addprefix",
    "gantiprefix",
    "listprefix",
    "resetprefix"
  ],
  "category": "owner",
  "desc": "Manajemen prefix bot",
  "usage": ".addprefix <prefix1> <prefix2>...",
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
