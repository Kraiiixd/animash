// Fitur group/ceklimitgrup — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("group/ceklimitgrup", {
  "name": "ceklimitgrup",
  "command": [
    "ceklimitgrup",
    "limitgrup",
    "ceklimitgroup",
    "limitgroup"
  ],
  "category": "group",
  "desc": "Melihat daftar limit (energi) member di grup ini.",
  "usage": ".ceklimitgrup",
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
