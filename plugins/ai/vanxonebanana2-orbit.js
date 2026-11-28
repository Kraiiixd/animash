// Fitur ai/vanxonebanana2 — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("ai/vanxonebanana2", {
  "name": "vanxonebanana2",
  "command": [
    "vanxonebanana2-orbit"
  ],
  "category": "ai",
  "desc": "Buat gambar dengan AI menggunakan prompt",
  "usage": ".vanxonebanana2 <prompt>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 30,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
