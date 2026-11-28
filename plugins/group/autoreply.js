// Fitur group/autoreply — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/autoreply", {
  "name": "autoreply",
  "command": [
    "autoreply",
    "smarttrigger",
    "smarttriggers"
  ],
  "category": "group",
  "desc": "Mengatur autoreply/smart triggers per grup",
  "usage": ".autoreply on/off/add/del/list/private",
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
