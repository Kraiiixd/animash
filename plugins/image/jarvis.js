// Fitur maker/jarvis — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("maker/jarvis", {
  "name": "jarvis",
  "command": [
    "jarvis",
    "memejarvis"
  ],
  "category": "image",
  "desc": "Fitur jarvis <teks>",
  "usage": ".jarvis <teks>",
  "limit": true
})
