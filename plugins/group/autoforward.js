// Fitur group/autoforward — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/autoforward", {
  "name": "autoforward",
  "command": [
    "autoforward",
    "autofw",
    "autofwd"
  ],
  "category": "group",
  "desc": "Auto forward pesan yang masuk ke grup ke grup ini",
  "usage": ".autoforward <on/off>",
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
