// Fitur premium/ytsummarize — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("premium/ytsummarize", {
  "name": "ytsummarize",
  "command": [
    "ytsummarize",
    "ytsummary",
    "summarizeyt",
    "ringkasyt"
  ],
  "category": "Premium",
  "desc": "Ringkasan video YouTube dengan AI",
  "usage": ".ytsummarize <url>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "cooldown": 60,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
