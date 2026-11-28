// Fitur main/gamenew — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("main/gamenew", {
  "name": "gamenew",
  "command": [
    "gamenew",
    "newgame",
    "youhugame"
  ],
  "category": "info",
  "desc": "Menu game Youhu untuk × - vanXone </>",
  "usage": ".gamenew",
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
