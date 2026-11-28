// Fitur stalker/ffstalk2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("stalker/ffstalk2", {
  "name": "ffstalk2",
  "command": [
    "ffstalk2",
    "freefireid2",
    "stalkff2",
    "freefirestalk2"
  ],
  "category": "stalker",
  "desc": "Stalk ID Free Fire dengan kartu profil, karakter, dan pet - versi 2",
  "usage": ".ffstalk2 <uid>",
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
