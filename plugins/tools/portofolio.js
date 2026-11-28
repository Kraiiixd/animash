// Fitur tools/portofolio — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/portofolio", {
  "name": "portofolio",
  "command": [
    "portofolio",
    "porto",
    "portfolio"
  ],
  "category": "tools",
  "desc": "Simulasi portofolio saham & crypto",
  "usage": ".portofolio <add/remove/cek/reset> <kode> <jumlah> <harga beli>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
