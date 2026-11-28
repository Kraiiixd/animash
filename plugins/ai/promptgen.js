// Fitur ai/promptgen — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/promptgen", {
  "name": "promptgen",
  "command": [
    "promptgen",
    "promptai",
    "genprompt",
    "prompt"
  ],
  "category": "ai",
  "desc": "Fitur promptgen <deskripsi>",
  "usage": ".promptgen <deskripsi>",
  "limit": true
})
