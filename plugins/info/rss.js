// Fitur info/rss — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("main/rss", {
  "name": "rss",
  "command": [
    "rss",
    "mem",
    "memoribot"
  ],
  "category": "info",
  "desc": "Lihat pemakaian memori (RSS & heap) bot saat ini",
  "usage": ".rss",
  "owner": false,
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
