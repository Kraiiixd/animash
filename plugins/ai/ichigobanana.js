// Fitur ai/ichigobanana — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("ai/ichigobanana", {
  "name": "bananaedit",
  "command": [
    "bananaedit"
  ],
  "category": "ai",
  "desc": "Edit gambar dengan AI menggunakan prompt",
  "usage": ".ichigobanana <prompt>",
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
