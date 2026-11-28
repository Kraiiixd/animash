// Fitur ai/vanxone-ai — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("ai/vanxone-ai", {
  "name": "vanxone-ai",
  "command": [
    "vanxone-ai-zenith",
    "vanxoneai-zenith",
    "vanxone-zenith"
  ],
  "category": "ai",
  "desc": "Chat dengan × - vanXone </> — Asisten bot cerdas",
  "usage": ".vanxone-ai <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
