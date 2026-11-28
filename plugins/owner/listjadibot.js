// Fitur owner/listjadibot — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/listjadibot", {
  "name": "listjadibot",
  "command": [
    "listjadibot",
    "jadibotlist",
    "alljadibot"
  ],
  "category": "owner",
  "desc": "Lihat semua session jadibot yang tersimpan",
  "usage": ".listjadibot",
  "owner": true,
  "group": false,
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
