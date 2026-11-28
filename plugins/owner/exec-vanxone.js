// Fitur engine3/owner/exec — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/exec", {
  "name": "exec",
  "command": [
    "exec",
    "run",
    "execute"
  ],
  "category": "owner",
  "desc": "Jalankan kode JS dari pesan yang di-reply (Owner Only)",
  "usage": ".> (reply pesan berisi kode)",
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
