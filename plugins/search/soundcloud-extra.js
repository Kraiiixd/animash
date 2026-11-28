// Fitur search/soundcloud — didaftarkan lewat wrapper (sebelumnya tidak terdaftar), kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/soundcloud", {
  "name": "scs",
  "command": [
    "scs"
  ],
  "category": "search",
  "desc": "Cari lagu di SoundCloud",
  "usage": ".scs",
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
