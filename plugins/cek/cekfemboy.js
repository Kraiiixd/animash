// Fitur cek/cekfemboy — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("cek/cekfemboy", {
  "name": "cekfemboy",
  "command": [
    "cekfemboy",
    "femboy"
  ],
  "category": "cek",
  "desc": "Cek seberapa femboy kamu",
  "usage": ".cekfemboy <nama>",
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
