// Fitur owner/resetlevel — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/resetlevel", {
  "name": "resetlevel",
  "command": [
    "resetlevel",
    "resetlvl",
    "rstlevel",
    "rstlvl"
  ],
  "category": "owner",
  "desc": "Reset level user ke 1",
  "usage": ".resetlevel [@user]",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
