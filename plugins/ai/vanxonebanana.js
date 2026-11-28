// Fitur ai/vanxonebanana — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("ai/vanxonebanana", {
  "name": "vanxonebanana",
  "command": [
    "vanxonebanana-zenith"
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
