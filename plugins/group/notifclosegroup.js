// Fitur group/notifclosegroup — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/notifclosegroup", {
  "name": "notifclosegroup",
  "command": [
    "notifclosegroup",
    "notifclose"
  ],
  "category": "group",
  "desc": "Toggle notifikasi saat grup ditutup",
  "usage": ".notifclosegroup on/off",
  "owner": false,
  "group": true,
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
