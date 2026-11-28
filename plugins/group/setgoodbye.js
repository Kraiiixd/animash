// Fitur group/setgoodbye — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/setgoodbye", {
  "name": "setgoodbye",
  "command": [
    "setgoodbye",
    "customgoodbye"
  ],
  "category": "group",
  "desc": "Set custom goodbye message",
  "usage": ".setgoodbye <pesan>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
