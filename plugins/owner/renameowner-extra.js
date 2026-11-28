// Fitur owner/renameowner — didaftarkan lewat wrapper (sebelumnya tidak terdaftar), kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/renameowner", {
  "name": "ownername",
  "command": [
    "ownername",
    "renameowner"
  ],
  "category": "owner",
  "desc": "Ganti nama owner yang tampil di bot",
  "usage": ".ownername",
  "owner": true,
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
