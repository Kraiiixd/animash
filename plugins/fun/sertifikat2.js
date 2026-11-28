// Fitur fun/sertifikat2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("fun/sertifikat2", {
  "name": "sertifikat2",
  "command": [
    "sertifikat2",
    "sertif2",
    "sertifikattolol2",
    "sertolol2"
  ],
  "category": "fun",
  "desc": "Generate sertifikat tolol dengan nama kustom",
  "usage": ".sertifikat2 <nama>",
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
