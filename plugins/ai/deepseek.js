// Fitur ai/deepseek — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("ai/deepseek", {
  "name": "deepseek",
  "command": [
    "deepseek",
    "ds",
    "dsv4",
    "deepthink"
  ],
  "category": "ai",
  "desc": "Chat dengan DeepSeek V4 (thinking/reasoning)",
  "usage": ".deepseek <pertanyaan>",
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
    "scrapers": [
      "deepseek"
    ],
    "assets": []
  }
})
