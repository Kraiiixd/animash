// Fitur group/mampir — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/mampir", {
  "name": "mampir",
  "command": [
    "mampir",
    "dateng",
    "sayhi"
  ],
  "category": "group",
  "desc": "🌸 × - vanXone </> Style - Ajak semua anggota mampir ke VT baru! (Admin Only, tag admin pengirim)",
  "usage": ".mampir <link VT TikTok>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
