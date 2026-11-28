// Fitur engine1/downloader/ssdl — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("downloader/ssdl", {
  "name": "ssdl",
  "command": [
    "ssdl",
    "slideshare",
    "ssimg"
  ],
  "category": "download",
  "desc": "Ambil semua gambar slide dari link SlideShare",
  "usage": ".ssdl <link slideshare>",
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
  },
  "override": true
})
