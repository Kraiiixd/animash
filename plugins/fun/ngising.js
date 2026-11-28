// Fitur fun/ngising — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("fun/ngising", {
  "name": "ngising",
  "command": [
    "ngising",
    "ngeden",
    "boker",
    "pup"
  ],
  "category": "fun",
  "desc": "Cek status ngising receh kamu hari ini",
  "usage": ".ngising",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
