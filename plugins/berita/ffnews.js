// Fitur berita/ffnews — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("berita/ffnews", {
  "name": "ffnews",
  "command": [
    "ffnews",
    "beritaff",
    "freefirenews"
  ],
  "category": "berita",
  "desc": "Berita terbaru Free Fire dari Garena",
  "usage": ".ffnews",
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
