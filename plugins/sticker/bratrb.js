// Fitur sticker/bratrb — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("sticker/bratrb", {
  "name": "bratrb",
  "command": [
    "bratrb",
    "bratremovebg",
    "bratrbtext"
  ],
  "category": "sticker",
  "desc": "Buat sticker teks transparan gaya brat",
  "usage": ".bratrb <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
