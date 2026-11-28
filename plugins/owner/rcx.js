// Fitur owner/rcx — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/rcx", {
  "name": "rcx",
  "command": [
    "rcx",
    "slken"
  ],
  "category": "owner",
  "desc": "Sticker reaction numpuk N kali ke pesan yang di-reply",
  "usage": ".rcx <jumlah> (reply pesan target)",
  "owner": true,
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
