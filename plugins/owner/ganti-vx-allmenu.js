// Fitur owner/ganti-vx-allmenu — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-allmenu", {
  "name": "ganti-vx-allmenu.jpg",
  "command": [
    "ganti-vx-allmenu.jpg",
    "gantiallemenu",
    "setvxallmenu"
  ],
  "category": "owner",
  "desc": "Ganti gambar vx-allmenu.jpg (thumbnail allmenu)",
  "usage": ".ganti-vx-allmenu.jpg (reply/kirim gambar atau URL)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
