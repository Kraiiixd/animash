// Fitur group/tagsider — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/tagsider", {
  "name": "tagsider",
  "command": [
    "tagsider",
    "tagnonaktif",
    "panggilsider"
  ],
  "category": "group",
  "desc": "Memanggil member tidak aktif dengan gaya idol ekspresif ✨",
  "usage": ".tagsider <pesan>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 30,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
