// Fitur profil/cekvip — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("user/cekvip", {
  "name": "cekvip",
  "command": [
    "cekvip",
    "checkvip",
    "vipinfo",
    "statusvip"
  ],
  "category": "profil",
  "desc": "Cek status VIP user",
  "usage": ".cekvip [@user]",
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
