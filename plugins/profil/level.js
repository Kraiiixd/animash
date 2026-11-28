// Fitur user/level — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("user/level", {
  "name": "level",
  "command": [
    "level",
    "lvl",
    "ceklevel"
  ],
  "category": "profil",
  "desc": "Cek level user",
  "usage": ".level [@user]",
  "owner": false,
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
