// Fitur ai/vanxonebanana — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("ai/vanxonebanana", {
  "name": "vanxonebanana",
  "command": [
    "vanxonebanana-orbit"
  ],
  "category": "ai",
  "desc": "Edit gambar dengan AI menggunakan prompt",
  "usage": ".vanxonebanana <prompt>",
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
