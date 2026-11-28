// Fitur ai/airealtime — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/airealtime", {
  "name": "airealtime",
  "command": [
    "airealtime",
    "aireal",
    "airealt"
  ],
  "category": "ai",
  "desc": "Fitur airealtime <pertanyaan>",
  "usage": ".airealtime <pertanyaan>",
  "limit": true
})
