// Fitur ai/chatgpt — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/chatgpt", {
  "name": "chatgpt",
  "command": [
    "chatgpt"
  ],
  "category": "ai",
  "desc": "Fitur chatgpt <pesan>",
  "usage": ".chatgpt <pesan>",
  "limit": true
})
