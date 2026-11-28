// Fitur sticker/kannabrat — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("sticker/kannabrat", {
  "name": "kannabrat",
  "command": [
    "kannabrat",
    "kanna",
    "kannagen"
  ],
  "category": "sticker",
  "desc": "Membuat sticker Kanna dengan teks",
  "usage": ".kannabrat <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
