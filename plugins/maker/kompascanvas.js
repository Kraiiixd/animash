// Fitur maker/kompascanvas — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/kompascanvas", {
  "name": "kompascanvas",
  "command": [
    "kompascanvas",
    "kompas"
  ],
  "category": "maker",
  "desc": "Membuat gambar meme headline berita ala Kompas dari foto",
  "usage": ".kompascanvas <teks berita>",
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
