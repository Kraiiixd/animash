// Fitur canvas/fakewa — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/fakewa", {
  "name": "fakewa",
  "command": [
    "fakewa"
  ],
  "category": "image",
  "desc": "Bikin profil WA palsu",
  "usage": ".fakewa <nama>|<nomor>|[status] (reply/kirim foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
