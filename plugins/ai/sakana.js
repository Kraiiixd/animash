// Fitur ai/sakana — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/sakana", {
  "name": "sakana",
  "command": [
    "sakana",
    "sakanaai"
  ],
  "category": "ai",
  "desc": "Fitur sakana <pertanyaan>",
  "usage": ".sakana <pertanyaan>",
  "limit": true
})
