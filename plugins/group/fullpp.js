// Fitur group/fullpp — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("group/fullpp", {
  "name": "fullpp",
  "command": [
    "fullpp",
    "setppfull",
    "ppfull"
  ],
  "category": "group",
  "desc": "Set Foto Profil Group/Bot tanpa crop (Full Size)",
  "usage": ".fullpp <reply/kirim gambar>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
