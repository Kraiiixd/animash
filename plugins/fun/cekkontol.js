// Fitur fun/cekkontol — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("fun/cekkontol", {
  "name": "cekkontol",
  "command": [
    "cekkontol",
    "kontolcheck"
  ],
  "category": "fun",
  "desc": "Cek ukuran random (bercanda doang)",
  "usage": ".cekkontol <nama>",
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
