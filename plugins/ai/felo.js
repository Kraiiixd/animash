// Fitur ai/felo — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/felo", {
  "name": "felo",
  "command": [
    "felo",
    "feloai"
  ],
  "category": "ai",
  "desc": "Fitur felo <pertanyaan>",
  "usage": ".felo <pertanyaan>",
  "limit": true
})
