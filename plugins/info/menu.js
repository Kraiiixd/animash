// Fitur main/menu — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("main/menu", {
  "name": "menu",
  "command": [
    "menu",
    "help"
  ],
  "category": "info",
  "desc": "Tampilkan daftar perintah",
  "usage": ".menu [kategori|all]"
})
