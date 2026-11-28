// Fitur tools/smmorder — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/smmorder", {
  "name": "smmorder",
  "command": [
    "smmorder",
    "smmbuy",
    "ordermm"
  ],
  "category": "tools",
  "desc": "Order layanan Suntik Sosmed (SMM) — followers, likes, views, dll",
  "usage": ".smmorder <service_id> <link/target> <jumlah> [komentar]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
