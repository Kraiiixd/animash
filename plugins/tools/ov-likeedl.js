// Fitur engine1/download/likeedl — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/likeedl", {
  "name": "likeedl",
  "command": [
    "likeedl",
    "lkdl",
    "likee",
    "lk"
  ],
  "category": "download",
  "desc": "Download video Likee",
  "usage": ".lkdl <url>",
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
  },
  "override": true
})
