// Fitur canvas/o-watercolortext — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/watercolortext", {
  "name": "watercolortext",
  "command": [
    "watercolortext",
    "watercolor",
    "wctext"
  ],
  "category": "image",
  "desc": "Buat gambar teks dengan efek watercolor",
  "usage": ".watercolortext <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
