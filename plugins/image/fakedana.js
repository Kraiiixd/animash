// Fitur canvas/fakedana — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/fakedana", {
  "name": "fakedana",
  "command": [
    "fakedana",
    "danafake"
  ],
  "category": "image",
  "desc": "Membuat gambar fake dana",
  "usage": ".fakedana <text>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
