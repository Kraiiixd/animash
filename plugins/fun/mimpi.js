// Fitur fun/mimpi — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/mimpi", {
  "name": "mimpi",
  "command": [
    "mimpi",
    "dream",
    "dreamworld"
  ],
  "category": "fun",
  "desc": "Jelajahi dunia mimpimu berdasarkan nama",
  "usage": ".mimpi <nama>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
