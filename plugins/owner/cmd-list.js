// Fitur _system/cmd-list — kode inti di engine/engine6
module.exports = require('../../lib/engine/engine6').plugin("_system/cmd-list", {
  "name": "listcmd",
  "command": [
    "listcmd"
  ],
  "category": "owner",
  "desc": "Perintah listcmd",
  "usage": "listcmd",
  "owner": false,
  "group": false,
  "admin": false,
  "botAdmin": false,
  "premium": false
})
