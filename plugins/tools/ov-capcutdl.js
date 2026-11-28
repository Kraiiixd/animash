// Fitur engine1/download/capcutdl — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/capcutdl", {
  "name": "capcutdl",
  "command": [
    "capcutdl",
    "ccdl",
    "capcut",
    "cc"
  ],
  "category": "download",
  "desc": "Download video CapCut",
  "usage": ".ccdl <url>",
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
