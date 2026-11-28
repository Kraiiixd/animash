// Fitur owner/renewsewa — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/renewsewa", {
  "name": "renewsewa",
  "command": [
    "renewsewa"
  ],
  "category": "owner",
  "desc": "Perpanjang durasi sewa grup",
  "usage": ".renewsewa <link/id grup> <durasi>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
