// Fitur tools/fakepolling — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("tools/fakepolling", {
  "name": "fakepoll",
  "command": [
    "fakepoll",
    "fakepolling"
  ],
  "category": "tools",
  "desc": "✨ Buat Poll WA palsu ala × - vanXone </> Idol (Maks 10 opsi)",
  "usage": ".fakepoll <pertanyaan>\\n<opsi1>|<jumlah1>\\n<opsi2>|<jumlah2>\\n...\\n<opsi10>|<jumlah10>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
