// Fitur tools/imagepollch — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/imagepollch", {
  "name": "imagepollch",
  "command": [
    "imagepollch",
    "pollch",
    "imgpollch"
  ],
  "category": "tools",
  "desc": "Membuat polling interaktif berbasis gambar khusus untuk dikirim ke Saluran (Newsletter)",
  "usage": ".imagepollch <jid_saluran> | <nama_1> | <nama_2> | <url_1> | <url_2>",
  "owner": true,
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
