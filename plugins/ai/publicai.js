// Fitur ai/publicai — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/publicai", {
  "name": "publicai",
  "command": [
    "publicai"
  ],
  "category": "ai",
  "desc": "Fitur publicai <pertanyaan>",
  "usage": ".publicai <pertanyaan>",
  "limit": true
})
