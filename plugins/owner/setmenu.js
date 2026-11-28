// Fitur main/setmenu — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("main/setmenu", {
  "name": "setmenu",
  "command": [
    "setmenu"
  ],
  "category": "owner",
  "desc": "Ganti tipe tampilan menu",
  "usage": ".setmenu 1-7",
  "owner": true
})
