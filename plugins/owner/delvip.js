// Fitur owner/delvip — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/delvip", {
  "name": "delvip",
  "command": [
    "delvip",
    "removevip",
    "hapusvip"
  ],
  "category": "owner",
  "desc": "Hapus VIP user",
  "usage": ".delvip @user",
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
