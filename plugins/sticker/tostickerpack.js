// Fitur sticker/tostickerpack — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("sticker/tostickerpack", {
  "name": "tostickerpack",
  "command": [
    "tostickerpack",
    "tospack",
    "spack",
    "tsp"
  ],
  "category": "sticker",
  "desc": "Ubah album foto yang di-reply jadi sticker pack WhatsApp",
  "usage": ".tostickerpack <nama pack> (reply ke pesan album foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
