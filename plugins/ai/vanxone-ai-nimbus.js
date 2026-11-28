// Fitur engine3/ai/vanxone-ai — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/vanxone-ai", {
  "name": "vanxone-ai",
  "command": [
    "vanxone-ai",
    "vanxoneai",
    "× - vanXone </>"
  ],
  "category": "ai",
  "desc": "Chat dengan × - vanXone </> — Asisten bot cerdas",
  "usage": ".vanxone-ai <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
