// Fitur owner/addvip — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/addvip", {
  "name": "addvip",
  "command": [
    "addvip",
    "setvip",
    "gibbvip"
  ],
  "category": "owner",
  "desc": "Tambah VIP ke user",
  "usage": ".addvip @user [durasi]",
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
