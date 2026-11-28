// Fitur ai/ai-rewriter — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("ai/ai-rewriter", {
  "name": "ai-rewriter",
  "command": [
    "ai-rewriter",
    "airewriter",
    "rewriteai"
  ],
  "category": "ai",
  "desc": "Tulis ulang teks dengan tone tertentu",
  "usage": ".ai-rewriter <text> | <tone>",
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
