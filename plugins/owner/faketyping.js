// Fitur owner/faketyping — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/faketyping", {
  "name": "faketyping",
  "command": [
    "faketyping",
    "faketype",
    "ftyping"
  ],
  "category": "owner",
  "desc": "Fake typing otomatis di semua grup (ikut aktif saat AFK)",
  "usage": ".faketyping <on/off/status>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
