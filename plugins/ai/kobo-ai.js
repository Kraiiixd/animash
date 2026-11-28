// Fitur ai/kobo-ai — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/kobo-ai", {
  "name": "kobo-ai",
  "command": [
    "kobo-ai",
    "koboai",
    "kobo"
  ],
  "category": "ai",
  "desc": "Chat dengan Kobo Kanaeru — VTuber Hololive ID",
  "usage": ".kobo-ai <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [
      "unlimitedai"
    ],
    "assets": []
  }
})
