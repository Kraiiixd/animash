// Fitur main/test — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("main/test", {
  "name": "test",
  "command": [
    "test"
  ],
  "category": "owner",
  "desc": "Test Poll Menu Interaktif",
  "usage": ".poll",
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
