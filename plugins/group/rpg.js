// Fitur group/rpg — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/rpg", {
  "name": "rpg",
  "command": [
    "rpg",
    "togglerpg"
  ],
  "category": "group",
  "desc": "Mengaktifkan atau menonaktifkan fitur RPG di grup",
  "usage": ".rpg <on/off>",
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
