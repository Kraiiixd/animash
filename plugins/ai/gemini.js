// Fitur ai/gemini — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/gemini", {
  "name": "gemini",
  "command": [
    "gemini",
    "bard"
  ],
  "category": "ai",
  "desc": "Fitur gemini <pesan>",
  "usage": ".gemini <pesan>",
  "limit": true
})
