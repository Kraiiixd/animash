// Fitur game/checkersvanxone — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("game/checkersvanxone", {
  "name": "checkers",
  "command": [
    "checkers",
    "dam",
    "caturdam",
    "zerocheckers"
  ],
  "category": "game",
  "desc": "Game catur dam / checkers × - vanXone </>! Makan semua pion lawan untuk menang.",
  "usage": ".checkers [@lawan]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
