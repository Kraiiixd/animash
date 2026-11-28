// Fitur engine1/download/tiktokdldoc — kode inti di engine/engine1 (menimpa versi lama: varian terbaik hasil merge)
module.exports = require('../../lib/engine/engine1').plugin("download/tiktokdldoc", {
  "name": [
    "tiktokdldoc",
    "ttdoc"
  ],
  "command": [
    "tiktokdldoc,ttdoc",
    "tiktokdoc"
  ],
  "category": "download",
  "desc": "Download video TikTok sebagai dokumen",
  "usage": ".ttdoc <url>",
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
