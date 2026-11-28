// Fitur ai/faceswap — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("ai/faceswap", {
  "name": "faceswap",
  "command": [
    "faceswap",
    "fs",
    "swapface"
  ],
  "category": "ai",
  "desc": "Tukar wajah dari 2 gambar",
  "usage": ".faceswap (kirim/reply 2 gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 30,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
