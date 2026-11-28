// Fitur ai/deepai — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/deepai", {
  "name": "deepai",
  "command": [
    "deepai",
    "deep-ai"
  ],
  "category": "ai",
  "desc": "Fitur deepai <teks>",
  "usage": ".deepai <teks>",
  "limit": true
})
