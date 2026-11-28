// Fitur tools/pairedmedia — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/pairedmedia", {
  "name": "pairedmedia",
  "command": [
    "pairedmedia",
    "pmedia",
    "sendalbum"
  ],
  "category": "tools",
  "desc": "Mengirim gambar dan video yang ditautkan (Paired Media).",
  "usage": ".pairedmedia",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
