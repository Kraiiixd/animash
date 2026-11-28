// Fitur maker/fakecall — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("maker/fakecall", {
  "name": "fakecall",
  "command": [
    "fakecall",
    "fakevc"
  ],
  "category": "image",
  "desc": "Fitur fakecall <nama | durasi>",
  "usage": ".fakecall <nama | durasi>",
  "limit": true
})
