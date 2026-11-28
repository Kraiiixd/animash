// Fitur fun/respon — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("fun/respon", {
  "name": "autovanxone",
  "command": [
    "autovanxone"
  ],
  "category": "fun",
  "desc": "Auto respon jika ada yang menyebut × - vanXone </>",
  "usage": ".autovanxone on/off",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
