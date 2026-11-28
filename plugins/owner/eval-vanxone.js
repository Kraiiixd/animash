// Fitur engine3/owner/eval — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/eval", {
  "name": "eval",
  "command": [
    "ev",
    "evaluate",
    "=>"
  ],
  "category": "owner",
  "desc": "Jalankan kode JavaScript (Owner Only)",
  "usage": "=> <code> atau .$ <code>",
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
