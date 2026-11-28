// Fitur downloader/stickerly2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("downloader/stickerly2", {
  "name": "stickerly2",
  "command": [
    "stickerly2",
    "sly2",
    "stickersly2"
  ],
  "category": "downloader",
  "desc": "Download sticker pack data from Sticker.ly link",
  "usage": ".stickerly <url>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
