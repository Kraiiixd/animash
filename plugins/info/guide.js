// Fitur main/guide — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("main/guide", {
  "name": "guide",
  "command": [
    "tutorial",
    "guide",
    "panduan"
  ],
  "category": "info",
  "desc": "Tutorial penggunaan bot",
  "usage": ".guide"
})
