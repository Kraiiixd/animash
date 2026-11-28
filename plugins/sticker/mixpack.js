// Fitur sticker/mixpack — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("sticker/mixpack", {
  "name": "mixpack",
  "command": [
    "mixpack",
    "emojimixpack"
  ],
  "category": "sticker",
  "desc": "Buat stiker pack native dari kombinasi emoji",
  "usage": ".mixpack 😂🔥,🥹💀,😎🤖",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
