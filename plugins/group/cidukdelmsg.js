// Fitur group/cidukdelmsg — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/cidukdelmsg", {
  "name": "cidukdelmsg",
  "command": [
    "cidukdelmsg",
    "ciduk"
  ],
  "category": "group",
  "desc": "Ciduk user yang hapus pesan! Bot kirim stiker kalau ada pesan dihapus di grup.",
  "usage": ".cidukdelmsg <on/off/add/list>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
