// Fitur tools/fkontak — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("tools/fkontak", {
  "name": "fkontak",
  "command": [
    "fkontak",
    "fcontact",
    "fvc"
  ],
  "category": "tools",
  "desc": "Buat fake contact card dengan nama dan nomor custom.",
  "usage": ".fkontak <nomor>,<nama>",
  "owner": false,
  "group": false,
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
