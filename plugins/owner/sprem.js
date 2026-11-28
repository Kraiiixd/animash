// Fitur engine1/owner/sprem — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/sprem", {
  "name": "sprem",
  "command": [
    "stickerpremium",
    "premiumsticker"
  ],
  "category": "owner",
  "desc": "Mengubah sticker biasa menjadi sticker premium",
  "usage": ".sprem [nomor]",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
