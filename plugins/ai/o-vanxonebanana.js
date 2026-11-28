// Fitur ai/o-vanxonebanana — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/vanxonebanana", {
  "name": "vanxonebanana",
  "command": [
    "vanxonebanana"
  ],
  "category": "ai",
  "desc": "Edit gambar dengan AI menggunakan prompt",
  "usage": ".vanxonebanana <prompt>",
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
