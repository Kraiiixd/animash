// Fitur group/totag — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/totag", {
  "name": "totag",
  "command": [
    "tagall2",
    "mentionall"
  ],
  "category": "group",
  "desc": "Tag semua member dengan reply pesan",
  "usage": ".totag (reply pesan)",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": true,
  "cooldown": 30,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
