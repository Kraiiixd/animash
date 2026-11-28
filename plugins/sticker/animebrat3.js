// Fitur sticker/animebrat3 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("sticker/animebrat3", {
  "name": "bratanime3",
  "command": [
    "bratanime3",
    "animebrat3"
  ],
  "category": "sticker",
  "desc": "Membuat sticker brat anime versi 3",
  "usage": ".animebrat3 <text>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
