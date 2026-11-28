// Fitur grup/votekick — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("grup/votekick", {
  "name": "votekick",
  "command": [
    "votekick",
    "vkick",
    "kik2",
    "vkik"
  ],
  "category": "group",
  "desc": "Perintah votekick",
  "usage": "",
  "group": true,
  "admin": true,
  "botAdmin": true
})
