// Fitur downloader/unduhmedia — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("download/unduhmedia", {
  "name": "unduhmedia",
  "command": [
    "unduhmedia",
    "udm"
  ],
  "category": "downloader",
  "desc": "Download media TikTok, Instagram, Threads, Spotify, X, Pinterest, Facebook, SoundCloud",
  "usage": ".unduhmedia <url>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
