// Fitur ai/powerbrain — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/powerbrain", {
  "name": "powerbrain",
  "command": [
    "powerbrain",
    "powerbrainai"
  ],
  "category": "ai",
  "desc": "Fitur powerbrain <pertanyaan>",
  "usage": ".powerbrain <pertanyaan>",
  "limit": true
})
