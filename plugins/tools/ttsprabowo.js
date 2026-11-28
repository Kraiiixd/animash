// Fitur tts/ttsprabowo — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("tts/ttsprabowo", {
  "name": "ttsprabowo",
  "command": [
    "ttsprabowo"
  ],
  "category": "tools",
  "desc": "Text-to-speech pakai suara Prabowo",
  "usage": ".ttsprabowo <teks>",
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
