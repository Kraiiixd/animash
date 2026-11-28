// Fitur vps/vpskontrol — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("vps/vpskontrol", {
  "name": "turnon",
  "command": [
    "turnon",
    "turnoff",
    "restartvps",
    "rebootvps"
  ],
  "category": "vps",
  "desc": "Kontrol VPS (on/off/restart)",
  "usage": ".turnon <id>",
  "owner": false,
  "group": false,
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
