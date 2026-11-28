// Fitur owner/ganti-vanxone-levelup — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-levelup", {
  "name": "ganti-vanxone-levelup.jpg",
  "command": [
    "ganti-vanxone-levelup.jpg",
    "gantiourinlevelup",
    "setourinlevelup"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-levelup.jpg",
  "usage": ".ganti-vanxone-levelup.jpg (reply/kirim gambar)",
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
