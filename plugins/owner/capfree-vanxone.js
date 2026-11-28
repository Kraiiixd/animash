// Fitur engine3/owner/capfree — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/capfree", {
  "name": "capfree",
  "command": [
    "capfree",
    "capgratis",
    "setfree"
  ],
  "category": "owner",
  "desc": "Mengecap banyak fitur sekaligus menjadi gratis",
  "usage": ".capfree <nama_fitur1> <nama_fitur2> ...",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
