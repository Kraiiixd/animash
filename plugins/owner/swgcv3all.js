// Fitur owner/swgcv3all — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/swgcv3all", {
  "name": "swgcv3all",
  "command": [
    "swgcv3all",
    "statusgrupv3all"
  ],
  "category": "owner",
  "desc": "Post Group Status V2 ke SEMUA grup, support mode Close Friends",
  "usage": ".swgcv3all <teks> atau reply media | .swgcv3all cf <teks> untuk mode Close Friends",
  "owner": true,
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
