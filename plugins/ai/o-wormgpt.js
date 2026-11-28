// Fitur ai/o-wormgpt — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/wormgpt", {
  "name": "wormgpt",
  "command": [
    "wormgpt",
    "worm"
  ],
  "category": "ai",
  "desc": "Chat dengan WormGPT (uncensored AI)",
  "usage": ".wormgpt <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
