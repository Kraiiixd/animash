// Fitur ai/shizuku — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/shizuku", {
  "name": "shizuku",
  "command": [
    "shizuku"
  ],
  "category": "ai",
  "desc": "Fitur shizuku <pesan>",
  "usage": ".shizuku <pesan>",
  "limit": true
})
