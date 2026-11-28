// Fitur tools/textidentify — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("tools/textidentify", {
  "name": "textidentify",
  "command": [
    "textidentify",
    "scantext",
    "identifytext"
  ],
  "category": "tools",
  "desc": "Mengambil/membaca teks dari gambar (OCR)",
  "usage": ".textidentify (reply/kirim gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
