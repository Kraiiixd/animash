// Fitur main/credit — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("main/credit", {
  "name": "credit",
  "command": [
    "credit"
  ],
  "category": "info",
  "desc": "Menampilkan credit × - vanXone </>.",
  "usage": ".credit",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
