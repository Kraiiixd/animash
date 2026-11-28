// Fitur user/levelup — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("user/levelup", {
  "name": "levelup",
  "command": [
    "levelup",
    "lvlup",
    "levelnotif"
  ],
  "category": "profil",
  "desc": "Toggle notifikasi level up",
  "usage": ".levelup <on/off>",
  "owner": false,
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
