// Fitur owner/addenergi — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/addenergi", {
  "name": "addenergi",
  "command": [
    "addenergi",
    "tambahenergi",
    "giveenergi",
    "addenergy"
  ],
  "category": "owner",
  "desc": "Tambah energi user",
  "usage": ".addenergi <jumlah> @user",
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
