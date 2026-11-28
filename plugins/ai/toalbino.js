// Fitur ai/toalbino — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("ai/toalbino", {
  "name": "toalbino",
  "command": [
    "toalbino",
    "albino",
    "albinostyle"
  ],
  "category": "ai",
  "desc": "Ubah gambar ke style Albino",
  "usage": ".toalbino (reply gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
