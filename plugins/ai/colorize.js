// Fitur ai/colorize — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("ai/colorize", {
  "name": "colorize",
  "command": [
    "colorize",
    "warnai"
  ],
  "category": "ai",
  "desc": "Warnai foto hitam-putih jadi berwarna pakai AI",
  "usage": ".colorize (reply gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 20,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
