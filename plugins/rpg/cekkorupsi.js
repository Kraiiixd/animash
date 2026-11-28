// Fitur rpg/cekkorupsi — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("rpg/cekkorupsi", {
  "name": "cekkorupsi",
  "command": [
    "cekkorupsi",
    "korupsistats",
    "statkorupsi",
    "riwayatkorupsi"
  ],
  "category": "rpg",
  "desc": "Cek statistik & riwayat korupsi kamu",
  "usage": ".cekkorupsi [@user]",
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
