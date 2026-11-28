// Fitur ai/ichigobanana2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("ai/ichigobanana2", {
  "name": "bananaedit2",
  "command": [
    "bananaedit2"
  ],
  "category": "ai",
  "desc": "Buat gambar dengan AI menggunakan prompt",
  "usage": ".ichigobanana2 <prompt>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
