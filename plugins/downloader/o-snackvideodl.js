// Fitur download/o-snackvideodl — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("download/snackvideodl", {
  "name": "snackvideodl",
  "command": [
    "snackvideodl",
    "svdl",
    "snackvideo"
  ],
  "category": "downloader",
  "desc": "Download video SnackVideo",
  "usage": ".svdl <url>",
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
