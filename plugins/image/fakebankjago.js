// Fitur canvas/fakebankjago — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/fakebankjago", {
  "name": "fakebankjago",
  "command": [
    "fakebankjago"
  ],
  "category": "image",
  "desc": "Membuat gambar chat iPhone style",
  "usage": ".fakebankjago <text>",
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
