// Fitur owner/setkoin — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/setkoin", {
  "name": "setkoin",
  "command": [
    "setkoin",
    "setexp",
    "setxp",
    "setcoin",
    "resetkoin",
    "resetexp"
  ],
  "category": "owner",
  "desc": "Set koin/exp user ke nilai tertentu langsung",
  "usage": ".setkoin <jumlah> @user | .setexp <jumlah> @user | .resetkoin @user | .resetexp @user",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
