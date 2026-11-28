// Fitur berita/mlbbnews — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("berita/mlbbnews", {
  "name": "mlbbnews",
  "command": [
    "mlbbnews",
    "beritaml",
    "mobilelegendsnews"
  ],
  "category": "berita",
  "desc": "Berita terbaru Mobile Legends: Bang Bang",
  "usage": ".mlbbnews",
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
