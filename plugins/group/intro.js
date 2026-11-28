// Fitur group/intro — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/intro", {
  "name": "intro",
  "command": [
    "perkenalan",
    "selamatdatang"
  ],
  "category": "group",
  "desc": "Tampilkan pesan intro grup",
  "usage": ".intro",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
