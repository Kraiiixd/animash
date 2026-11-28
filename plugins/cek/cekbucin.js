// Fitur cek/cekbucin — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("cek/cekbucin", {
  "name": "cekbucin",
  "command": [
    "bucin"
  ],
  "category": "cek",
  "desc": "Cek seberapa bucin kamu",
  "usage": ".cekbucin <nama>",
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
