// Fitur cek/ceksisaumur — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("cek/ceksisaumur", {
  "name": "ceksisaumur",
  "command": [
    "ceksisaumur",
    "sisaumur"
  ],
  "category": "cek",
  "desc": "Cek sisa umur kamu",
  "usage": ".ceksisaumur <nama>",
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
