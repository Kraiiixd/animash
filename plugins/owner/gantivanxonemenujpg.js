// Fitur owner/gantivanxonemenujpg — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/gantivanxonemenujpg", {
  "name": "ganti-vanxone-menu.jpg",
  "command": [
    "ganti-vanxone-menu.jpg",
    "ganvanxonemenu",
    "setvanxonemenu"
  ],
  "category": "owner",
  "desc": "Ganti gambar × - vanXone </>.jpg (thumbnail menu)",
  "usage": ".ganti-vanxone-menu.jpg (reply/kirim gambar)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
