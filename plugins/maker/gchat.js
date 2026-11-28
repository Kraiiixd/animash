// Fitur maker/gchat — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/gchat", {
  "name": "gchat",
  "command": [
    "gchat",
    "gstatusbar",
    "statusbarmaker"
  ],
  "category": "maker",
  "desc": "Membuat gambar status bar Android (jam, sinyal, baterai) dengan teks custom via API Cloud",
  "usage": ".gchat <teks> [--network 4G/5G/WIFI] [--signal 0-5] [--battery 0-100] [--charging true/false]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
