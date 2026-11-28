// Fitur owner/ganti-vanxone-store — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/ganti-vanxone-store", {
  "name": "ganti-vanxone-store.jpg",
  "command": [
    "ganti-vanxone-store.jpg",
    "gantistore",
    "setourinstore"
  ],
  "category": "owner",
  "desc": "Ganti gambar vanxone-store.jpg (thumbnail store)",
  "usage": ".ganti-vanxone-store.jpg (reply/kirim gambar)",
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
