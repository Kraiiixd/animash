// Fitur maker/hazzard — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("maker/hazzard", {
  "name": "hazzard",
  "command": [
    "hazzard",
    "hazard",
    "halfmirror",
    "symmetry"
  ],
  "category": "maker",
  "desc": "Setengah gambar normal, setengah di-mirror (horizontal/vertikal)",
  "usage": ".hazzard <h/v> (reply gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
