// Fitur group/groupadmin — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/groupadmin", {
  "name": "groupadmin",
  "command": [
    "groupadmin",
    "gadmin",
    "adminlock",
    "onlygroupadmin"
  ],
  "category": "group",
  "desc": "Batasi akses bot hanya untuk admin (per grup)",
  "usage": ".groupadmin on/off",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
