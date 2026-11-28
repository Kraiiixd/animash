// Fitur user/energi — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("user/energi", {
  "name": "energi",
  "command": [
    "energi",
    "myenergi",
    "limit",
    "ceklimit"
  ],
  "category": "profil",
  "desc": "Cek energi user",
  "usage": ".energi [@user]",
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
