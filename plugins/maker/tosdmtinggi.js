// Fitur maker/tosdmtinggi — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("maker/tosdmtinggi", {
  "name": "tosdmtinggi",
  "command": [
    "tosdmtinggi",
    "tosdm",
    "dmtinggi"
  ],
  "category": "maker",
  "desc": "🎀 Bikin gambar Fake DM Tinggi biar temen kamu panik~ Hehe! 🤭",
  "usage": ".tosdm (reply/kirim gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 5,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
