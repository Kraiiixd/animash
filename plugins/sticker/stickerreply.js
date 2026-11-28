// Fitur sticker/stickerreply — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("sticker/stickerreply", {
  "name": "stickerreply",
  "command": [
    "stickerreply",
    "stcreply",
    "sreply",
    "replysticker",
    "stickerannot"
  ],
  "category": "sticker",
  "desc": "Tempelkan stiker ke sebuah pesan (sticker annotation)",
  "usage": ".stickerreply [--quote] | .stickerreply set | .stickerreply del",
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
