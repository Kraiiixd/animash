// Fitur owner/cleanjunk — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/cleanjunk", {
  "name": "cleanjunk",
  "command": [
    "cleanjunk",
    "bersihsampah",
    "cleansampah",
    "cleantrash"
  ],
  "category": "owner",
  "desc": "Bersihkan file sampah (.bak, .corrupted, .tmp, .old) di seluruh project bot, termasuk folder session/storage",
  "usage": ".cleanjunk [hapus]",
  "owner": true,
  "group": false,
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
