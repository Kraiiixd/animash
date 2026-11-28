// Fitur ephoto/flagtext — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ephoto/flagtext", {
  "name": "flagtext",
  "command": [
    "flagtext"
  ],
  "category": "image",
  "desc": "Fitur flagtext <teks>",
  "usage": ".flagtext <teks>",
  "limit": true
})
