// Fitur sticker/attp — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("sticker/attp", {
  "name": "attp",
  "command": [
    "attp",
    "attp3",
    "attp2"
  ],
  "category": "sticker",
  "desc": "Membuat sticker animated text",
  "usage": ".attp <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
