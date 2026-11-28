// Fitur fun/trivia — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("fun/trivia", {
  "name": "trivia",
  "command": [
    "trivia",
    "jawabtrivia"
  ],
  "category": "fun",
  "desc": "Fitur trivia",
  "usage": ".trivia",
  "limit": true
})
