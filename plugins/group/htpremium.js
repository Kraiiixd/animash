// Fitur group/htpremium — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("group/htpremium", {
  "name": "htpremium",
  "command": [
    "htpremium",
    "hidetagpremium",
    "htprem"
  ],
  "category": "group",
  "desc": "Hidetag dengan support reply pesan (teks/media)",
  "usage": ".htprem [pesan] atau reply pesan",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
