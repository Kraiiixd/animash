// Fitur ai/zero — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/zero", {
  "name": "zero",
  "command": [
    "zero"
  ],
  "category": "ai",
  "desc": "Fitur zero <pesan>",
  "usage": ".zero <pesan>",
  "limit": true
})
