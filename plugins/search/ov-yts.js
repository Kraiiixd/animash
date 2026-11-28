// Fitur engine3/search/yts — kode inti di engine/engine3 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine3').plugin("search/yts", {
  "name": "yts",
  "command": [
    "youtubesearch"
  ],
  "category": "search",
  "desc": "Mencari video di YouTube berdasarkan kata kunci dan menampilkan detail lengkap beserta thumbnail.",
  "usage": ".yts <query>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  },
  "override": true
})
