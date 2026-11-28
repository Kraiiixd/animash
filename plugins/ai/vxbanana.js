// Fitur ai/vxbanana — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("ai/vxbanana", {
  "name": "vxbanana",
  "command": [
    "vxbanana"
  ],
  "category": "ai",
  "desc": "Edit gambar dengan AI menggunakan prompt (nano-banana)",
  "usage": ".vxbanana <prompt>",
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
