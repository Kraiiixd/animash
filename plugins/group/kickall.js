// Fitur group/kickall — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/kickall", {
  "name": "removeall",
  "command": [
    "removeall"
  ],
  "category": "group",
  "desc": "Kick semua member sekaligus (Instan)",
  "usage": ".kickall",
  "owner": true,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 60,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
