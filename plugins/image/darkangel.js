// Fitur canvas/darkangel — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/darkangel", {
  "name": "darkangel",
  "command": [
    "darkangel"
  ],
  "category": "image",
  "desc": "Bikin card dark angel dari fotomu",
  "usage": ".darkangel <teks> (reply/kirim foto)",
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
