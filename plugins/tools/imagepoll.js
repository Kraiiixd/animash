// Fitur tools/imagepoll — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/imagepoll", {
  "name": "imagepoll",
  "command": [
    "imagepoll",
    "pollimg",
    "imgpoll"
  ],
  "category": "tools",
  "desc": "Membuat polling interaktif berbasis banyak gambar menggunakan URL",
  "usage": ".imagepoll <nama_1> | <nama_2> | <url_1> | <url_2>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
