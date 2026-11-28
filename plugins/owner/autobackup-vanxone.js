// Fitur engine3/owner/autobackup — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/autobackup", {
  "name": "autobackup",
  "command": [
    "autobackup",
    "ab"
  ],
  "category": "owner",
  "desc": "Kelola sistem auto backup",
  "usage": ".autobackup <on/off/status/now> [interval]",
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
