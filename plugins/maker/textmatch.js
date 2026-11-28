// Fitur maker/textmatch — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/textmatch", {
  "name": "textmatch",
  "command": [
    "textmatch",
    "matchcut",
    "textmatchcut",
    "tmc"
  ],
  "category": "maker",
  "desc": "Bikin video text match cut dari teks (via API Cloud)",
  "usage": ".textmatch <teks>|[rasio]|[suara]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
