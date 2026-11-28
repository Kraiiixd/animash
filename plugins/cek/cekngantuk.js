// Fitur cek/cekngantuk — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("cek/cekngantuk", {
  "name": "cekngantuk",
  "command": [
    "ngantuk",
    "sleepy"
  ],
  "category": "cek",
  "desc": "Cek tingkat ngantuk kamu",
  "usage": ".cekngantuk <nama>",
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
