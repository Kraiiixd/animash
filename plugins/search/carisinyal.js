// Fitur search/carisinyal — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/carisinyal", {
  "name": "spekhp",
  "command": [
    "spekhp",
    "spek",
    "spesifikasi"
  ],
  "category": "search",
  "desc": "Mencari spesifikasi lengkap smartphone dari Carisinyal.",
  "usage": ".spekhp <nama hp>",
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
