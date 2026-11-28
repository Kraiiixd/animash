// Fitur fun/cekpacar — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/cekpacar", {
  "name": "cekpacar",
  "command": [
    "cekpacar",
    "pacar",
    "gebetan"
  ],
  "category": "fun",
  "desc": "Cek status hubungan seseorang",
  "usage": ".cekpacar atau .cekpacar @tag",
  "owner": false,
  "group": true,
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
