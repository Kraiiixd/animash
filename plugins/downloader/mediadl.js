// Fitur downloader/mediadl — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("download/mediadl", {
  "name": "mediadl",
  "command": [
    "mediadl",
    "mediadlget",
    "mdl",
    "alldl",
    "universaldl"
  ],
  "category": "downloader",
  "desc": "Download media dari berbagai platform (YouTube, TikTok, dll)",
  "usage": ".mediadl <url>",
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
