// Fitur vps/sisavps — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("vps/sisavps", {
  "name": "sisavps",
  "command": [
    "sisavps",
    "sisadroplet",
    "vpsquota"
  ],
  "category": "vps",
  "desc": "Cek sisa kuota VPS",
  "usage": ".sisavps",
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
