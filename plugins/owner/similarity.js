// Fitur owner/similarity — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/similarity", {
  "name": "similarity",
  "command": [
    "similarity",
    "setsimilarity",
    "sim"
  ],
  "category": "owner",
  "desc": "Mengaktifkan/menonaktifkan fitur similarity (saran typo)",
  "usage": ".similarity <on/off>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
