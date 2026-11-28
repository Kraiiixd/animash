// Fitur owner/autojoingc — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/autojoingc", {
  "name": "autojoingc",
  "command": [
    "autojoingc",
    "autojoin",
    "autojoingroup"
  ],
  "category": "owner",
  "desc": "Auto join grup dari link yang terdeteksi di chat",
  "usage": ".autojoingc on/off",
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
