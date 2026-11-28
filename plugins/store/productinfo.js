// Fitur store/productinfo — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("store/productinfo", {
  "name": "productinfo",
  "command": [
    "productinfo",
    "infoproduk",
    "detailproduk"
  ],
  "category": "store",
  "desc": "Lihat detail produk",
  "usage": ".productinfo <nomor>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
