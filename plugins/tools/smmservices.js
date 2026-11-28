// Fitur tools/smmservices — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/smmservices", {
  "name": "smmservices",
  "command": [
    "smmservices",
    "smmlist",
    "smservices",
    "layananmm"
  ],
  "category": "tools",
  "desc": "Lihat daftar layanan Suntik Sosmed (SMM) yang tersedia",
  "usage": ".smmservices [kategori]",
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
