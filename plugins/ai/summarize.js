// Fitur ai/summarize — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("ai/summarize", {
  "name": "summarize",
  "command": [
    "summarize",
    "sum",
    "tldr",
    "rangkum"
  ],
  "category": "ai",
  "desc": "Rangkum artikel dari URL, teks panjang, atau reply pesan",
  "usage": ".summarize <url/teks> atau reply pesan panjang",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 15,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
