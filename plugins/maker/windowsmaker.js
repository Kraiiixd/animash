// Fitur maker/windowsmaker — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/windowsmaker", {
  "name": "windowsmaker",
  "command": [
    "windowsmaker",
    "wm2"
  ],
  "category": "maker",
  "desc": "Fitur Windows Media Player Maker via Kyzo API",
  "usage": ".wm <teks>",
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
