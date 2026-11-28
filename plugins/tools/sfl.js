// Fitur bypass/sfl — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("bypass/sfl", {
  "name": "sfl",
  "command": [
    "sfl",
    "bypasssfl",
    "sflbypass"
  ],
  "category": "tools",
  "desc": "Fitur sfl <url>",
  "usage": ".sfl <url>",
  "limit": true
})
