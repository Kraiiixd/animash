// Fitur search/tiktoksearch2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("search/tiktoksearch2", {
  "name": "tiktoksearch2",
  "command": [
    "tiktoksearch2",
    "ttsearch2",
    "carittv2",
    "searchtiktok2"
  ],
  "category": "search",
  "desc": "Cari video TikTok lalu kirim 5 video hasilnya sebagai album",
  "usage": ".tiktoksearch2 <kata kunci>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
