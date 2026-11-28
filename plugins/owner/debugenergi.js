// Fitur owner/debugenergi — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/debugenergi", {
  "name": "debugenergi",
  "command": [
    "debugenergi",
    "deenergi",
    "debugenergy"
  ],
  "category": "owner",
  "desc": "Debug energi user",
  "usage": "",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
