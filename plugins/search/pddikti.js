// Fitur search/pddikti — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("search/pddikti", {
  "name": "pddikti",
  "command": [
    "pddikti",
    "dikti",
    "carimahasiswa"
  ],
  "category": "search",
  "desc": "Cari data Mahasiswa, Dosen, PT, dan Prodi dari PDDIKTI",
  "usage": ".pddikti <mode> <query>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
