// Fitur bypass/safelinku — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("bypass/safelinku", {
  "name": "safelinku",
  "command": [
    "safelinku"
  ],
  "category": "tools",
  "desc": "Fitur safelinku <url>",
  "usage": ".safelinku <url>",
  "limit": true
})
