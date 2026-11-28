// Fitur fun/coba — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/coba", {
  "name": "coba",
  "command": [
    "coba",
    "try"
  ],
  "category": "fun",
  "desc": "Coba tanyakan sesuatu ke bot",
  "usage": ".coba <pertanyaan>",
  "owner": false,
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
