// Fitur ai-image/nano — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai-image/nano", {
  "name": "nano",
  "command": [
    "nano",
    "nanobanana"
  ],
  "category": "ai",
  "desc": "Fitur nano <prompt>",
  "usage": ".nano <prompt>",
  "limit": true
})
