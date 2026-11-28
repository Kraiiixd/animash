// Fitur stalker/igstalk2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("stalker/igstalk2", {
  "name": "igstalk2",
  "command": [
    "igstalk2",
    "instagramstalk2",
    "stalkig2",
    "stalkinstagram2"
  ],
  "category": "stalker",
  "desc": "Stalk profil Instagram dengan kartu profil (centang verified) dan foto story - versi 2",
  "usage": ".igstalk2 <username>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
