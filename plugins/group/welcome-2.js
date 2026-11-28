// Fitur group/welcome — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/welcome", {
  "name": "welcome",
  "command": [
    "wc"
  ],
  "category": "group",
  "desc": "Mengatur welcome message untuk grup",
  "usage": ".welcome <on/off>",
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
