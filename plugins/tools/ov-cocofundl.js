// Fitur engine1/download/cocofundl — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/cocofundl", {
  "name": "cocofundl",
  "command": [
    "cocofundl",
    "cfdl",
    "cocofun"
  ],
  "category": "download",
  "desc": "Download video CocoFun",
  "usage": ".cfdl <url>",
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
