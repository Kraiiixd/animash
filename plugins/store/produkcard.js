// Fitur store/produkcard — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("store/produkcard", {
  "name": "produkcard",
  "command": [
    "produkcard",
    "katalogcard",
    "showproduk"
  ],
  "category": "store",
  "desc": "🛍️ Tampilkan produk sebagai kartu native WhatsApp (productMessage) lengkap dengan tombol beli",
  "usage": ".produkcard <nomor> | .produkcard all",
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
