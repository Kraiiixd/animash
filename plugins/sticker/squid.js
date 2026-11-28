// Fitur sticker/squid — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("sticker/squid", {
  "name": "squid",
  "command": [
    "squid",
    "squidboard",
    "squidward"
  ],
  "category": "sticker",
  "desc": "Stiker Squid 3D dengan teks hitam besar dan emoji/WEmoji",
  "usage": ".squid <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 8,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
