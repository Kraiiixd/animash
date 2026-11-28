// Fitur tools/ichigocalc — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/ichigocalc", {
  "name": "calchtml",
  "command": [
    "calchtml",
    "ccalc"
  ],
  "category": "tools",
  "desc": "Kalkulator Interaktif berbasis HTML Widget",
  "usage": ".ichigocalc",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
