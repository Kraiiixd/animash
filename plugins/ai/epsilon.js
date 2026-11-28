// Fitur ai/epsilon — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ai/epsilon", {
  "name": "epsilon",
  "command": [
    "epsilon",
    "epsilonai"
  ],
  "category": "ai",
  "desc": "Fitur epsilon <topik>",
  "usage": ".epsilon <topik>",
  "limit": true
})
