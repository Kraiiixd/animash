// Fitur info/toprole — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("main/toprole", {
  "name": "toprole",
  "command": [
    "toprole",
    "topperan",
    "rankrole"
  ],
  "category": "info",
  "desc": "Lihat leaderboard berdasarkan role user",
  "usage": ".toprole",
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
