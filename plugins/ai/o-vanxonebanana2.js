// Fitur ai/o-vanxonebanana2 — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/vanxonebanana2", {
  "name": "vanxonebanana2",
  "command": [
    "vanxonebanana2"
  ],
  "category": "ai",
  "desc": "Buat gambar dengan AI menggunakan prompt",
  "usage": ".vanxonebanana2 <prompt>",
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
