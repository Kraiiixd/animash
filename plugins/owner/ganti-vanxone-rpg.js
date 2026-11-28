// Fitur owner/ganti-vanxone-rpg — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-rpg", {
  "name": "ganti-vanxone-rpg.jpg",
  "command": [
    "ganti-vanxone-rpg.jpg",
    "gantirpg",
    "setourinrpg"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-rpg.jpg (thumbnail rpg)",
  "usage": ".ganti-vanxone-rpg.jpg (reply/kirim gambar)",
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
