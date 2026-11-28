// Fitur anime/alqanime — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("anime/alqanime", {
  "name": "alqanime",
  "command": [
    "alqanime"
  ],
  "category": "anime",
  "desc": "Fitur alqanime <on|off|status|test>",
  "usage": ".alqanime <on|off|status|test>",
  "group": true,
  "admin": true
})
