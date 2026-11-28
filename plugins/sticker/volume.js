// Fitur sticker/volume — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("sticker/volume", {
  "name": "volume",
  "command": [
    "volume",
    "volumeup",
    "volumedown"
  ],
  "category": "sticker",
  "desc": "Mengatur volume audio/video (naik/turunin)",
  "usage": ".volume <multiplier|persen>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
