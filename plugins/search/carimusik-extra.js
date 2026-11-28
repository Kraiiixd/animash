// Fitur search/carimusik — didaftarkan lewat wrapper (sebelumnya tidak terdaftar), kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("search/carimusik", {
  "name": "searchmusik",
  "command": [
    "searchmusik",
    "musiksearch"
  ],
  "category": "search",
  "desc": "Cari lagu dari berbagai sumber",
  "usage": ".searchmusik",
  "owner": false,
  "group": false,
  "admin": false,
  "botAdmin": false,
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
