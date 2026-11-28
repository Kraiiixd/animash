// Fitur ai/o-tocartoon — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/tocartoon", {
  "name": "tocartoon",
  "command": [
    "tocartoon",
    "cartoon",
    "cartoonify",
    "tooncartoon"
  ],
  "category": "ai",
  "desc": "Ubah foto menjadi gaya kartun",
  "usage": ".tocartoon (reply/kirim gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "admin": false,
  "botAdmin": false,
  "cooldown": 60,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
