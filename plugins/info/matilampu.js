// Fitur info/matilampu — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("info/matilampu", {
  "name": "matilampu",
  "command": [
    "matilampu",
    "pln",
    "gangguan",
    "listrik"
  ],
  "category": "info",
  "desc": "Cek info gangguan/mati lampu PLN di seluruh Indonesia",
  "usage": ".matilampu <kota/wilayah>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
