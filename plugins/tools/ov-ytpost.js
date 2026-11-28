// Fitur engine1/download/ytpost — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/ytpost", {
  "name": "ytpost",
  "command": [
    "ytpost",
    "ytcommunity",
    "ytupdate"
  ],
  "category": "download",
  "desc": "Ambil konten dari YouTube Community Post",
  "usage": ".ytpost <url>",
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
