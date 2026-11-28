// Fitur ai/venice — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/venice", {
  "name": "venice",
  "command": [
    "venice",
    "veniceai"
  ],
  "category": "ai",
  "desc": "Fitur venice <pesan>",
  "usage": ".venice <pesan>",
  "limit": true
})
