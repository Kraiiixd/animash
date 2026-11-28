// Fitur cek/cekprocastinator — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("cek/cekprocastinator", {
  "name": "cekprocastinator",
  "command": [
    "cekprocastinator",
    "procrastinator",
    "nunda"
  ],
  "category": "cek",
  "desc": "Cek tingkat suka menunda",
  "usage": ".cekprocastinator <nama>",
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
