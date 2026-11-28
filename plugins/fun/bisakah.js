// Fitur fun/bisakah — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/bisakah", {
  "name": "bisakah",
  "command": [
    "bisakah",
    "bisa"
  ],
  "category": "fun",
  "desc": "Tanya bot bisakah sesuatu",
  "usage": ".bisakah <pertanyaan>",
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
