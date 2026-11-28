// Fitur ephoto/brandcrowd — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("ephoto/brandcrowd", {
  "name": "brandcrowd",
  "command": [
    "brandcrowd",
    "bcrowd",
    "logomaker"
  ],
  "category": "image",
  "desc": "Fitur brandcrowd <nama brand>",
  "usage": ".brandcrowd <nama brand>",
  "limit": true
})
