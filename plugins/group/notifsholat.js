// Fitur group/notifsholat — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/notifsholat", {
  "name": "notifsholat",
  "command": [
    "notifsholat",
    "notifsolat"
  ],
  "category": "group",
  "desc": "Toggle notifikasi sholat untuk grup ini",
  "usage": ".notifsholat on/off",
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
