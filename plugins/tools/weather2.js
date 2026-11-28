// Fitur tools/weather2 — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/weather2", {
  "name": "weather2",
  "command": [
    "weather2",
    "cuaca2",
    "forecast"
  ],
  "category": "tools",
  "desc": "Perkiraan cuaca 5 hari ke depan dalam bentuk carousel",
  "usage": ".weather2 <kota>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
