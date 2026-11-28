// Fitur ai-image/aiedit — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai-image/aiedit", {
  "name": "aiedit",
  "command": [
    "aiedit"
  ],
  "category": "ai",
  "desc": "Fitur aiedit <prompt>",
  "usage": ".aiedit <prompt>",
  "limit": true
})
