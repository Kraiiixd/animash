// Fitur ai/chatgot — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("ai/chatgot", {
  "name": "chatgot",
  "command": [
    "chatgot",
    "cgot",
    "gotai"
  ],
  "category": "ai",
  "desc": "Chat AI via ChatGot (multi model)",
  "usage": ".chatgot [model] <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
