// Fitur game/survival — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("game/survival", {
  "name": "survival",
  "command": [
    "survival",
    "sv2"
  ],
  "category": "game",
  "desc": "Game survival lengkap dari × - vanXone </>.",
  "usage": ".survival <start|...>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
