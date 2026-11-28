// Fitur maker/duarviral — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/duarviral", {
  "name": "duarviral",
  "command": [
    "duarviral",
    "duar",
    "viralduar"
  ],
  "category": "maker",
  "desc": "Bikin gambar Duar Viral dari foto (background otomatis dihapus) via API Cloud",
  "usage": ".duarviral (kirim foto, reply foto, atau link gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
