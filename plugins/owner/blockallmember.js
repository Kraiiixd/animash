// Fitur owner/blockallmember — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/blockallmember", {
  "name": "blockallmember",
  "command": [
    "blockallmember",
    "blockall",
    "unblockallmember",
    "unblockall"
  ],
  "category": "owner",
  "desc": "Block semua member di semua grup yang diikuti bot",
  "usage": ".blockallmember",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
