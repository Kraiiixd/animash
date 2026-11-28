// Fitur tools/nulis — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("tools/nulis", {
  "name": "nulis",
  "command": [
    "tulis",
    "write"
  ],
  "category": "tools",
  "desc": "Generate tulisan tangan di kertas",
  "usage": ".nulis <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": [
      "vanxone-font",
      "vanxone-kertas"
    ]
  }
})
