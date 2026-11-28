// Fitur engine3/owner/savekontak — kode inti di engine/engine3 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine3').plugin("owner/savekontak", {
  "name": "savekontak",
  "command": [
    "savekontak",
    "sv",
    "svkontak"
  ],
  "category": "owner",
  "desc": "Menyimpan kontak dari grup menjadi file VCF",
  "usage": ".savekontak <nama>",
  "owner": true,
  "group": false,
  "private": true,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  },
  "override": true
})
