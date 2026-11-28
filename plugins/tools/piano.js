// Fitur tools/piano — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/piano", {
  "name": "piano",
  "command": [
    "piano",
    "htmlpiano",
    "pianowidget",
    "virtualpiano"
  ],
  "category": "tools",
  "desc": "Menampilkan Widget Piano HTML Interaktif di WhatsApp",
  "usage": ".piano",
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
