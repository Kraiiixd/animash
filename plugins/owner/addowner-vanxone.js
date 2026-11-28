// Fitur engine3/owner/addowner — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/addowner", {
  "name": "addowner",
  "command": [
    "setowner",
    "dedown",
    "ownerlist"
  ],
  "category": "owner",
  "desc": "Kelola owner bot (mode-aware)",
  "usage": ".addowner <nomor/@tag/reply>",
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
