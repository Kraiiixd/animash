// Fitur download/facebookdl — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("download/facebookdl", {
  "name": "facebookdl",
  "command": [
    "facebookdl",
    "fbdown"
  ],
  "category": "downloader",
  "desc": "Download video Facebook",
  "usage": ".facebookdl <url>",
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
