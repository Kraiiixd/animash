// Fitur image/fmeme — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("canvas/fmeme", {
  "name": "fmeme",
  "command": [
    "fmeme",
    "polisimeme"
  ],
  "category": "image",
  "desc": "Membuat meme interaktif berbasis canvas teks polisi",
  "usage": ".fmeme <kata-kata>",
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
