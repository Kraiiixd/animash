// Fitur cek/cekimut — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("cek/cekimut", {
  "name": "cekimut",
  "command": [
    "imut",
    "cute"
  ],
  "category": "cek",
  "desc": "Cek seberapa imut kamu",
  "usage": ".cekimut <nama>",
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
