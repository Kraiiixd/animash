// Fitur group/goodbye — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/goodbye", {
  "name": "goodbye",
  "command": [
    "goodbye",
    "bye"
  ],
  "category": "group",
  "desc": "Mengatur goodbye message untuk grup",
  "usage": ".goodbye <on/off>",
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
