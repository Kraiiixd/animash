// Fitur engine3/tools/rvo — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("tools/rvo", {
  "name": "rvo",
  "command": [
    "readvo",
    "readview"
  ],
  "category": "tools",
  "desc": "Baca pesan sekali lihat (view once)",
  "usage": ".rvo (reply pesan view once)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
