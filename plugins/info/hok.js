// Fitur info/hok — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("info/hok", {
  "name": "hok",
  "command": [
    "hok",
    "hokinfo",
    "honorofkings"
  ],
  "category": "info",
  "desc": "Informasi karakter Honor of Kings",
  "usage": ".hok <nama karakter>",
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
