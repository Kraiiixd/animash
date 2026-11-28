// Fitur engine1/download/krakenfiles — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/krakenfiles", {
  "name": [
    "krakenfiles",
    "kfiles",
    "kf"
  ],
  "command": [
    "krakenfiles,kfiles,kf",
    "kraken",
    "kfdl"
  ],
  "category": "download",
  "desc": "Download file dari KrakenFiles",
  "usage": ".krakenfiles <url>",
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
