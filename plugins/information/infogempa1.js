// Fitur information/infogempa1 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("information/infogempa1", {
  "name": "infogempa1",
  "command": [
    "infogempa1",
    "gempa1",
    "bmkg1"
  ],
  "category": "information",
  "desc": "Scraper data peringatan Gempa Terkini langsung dari BMKG",
  "usage": ".gempa1",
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
