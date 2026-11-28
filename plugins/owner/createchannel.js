// Fitur owner/createchannel — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/createchannel", {
  "name": "createchannel",
  "command": [
    "createchannel",
    "createch"
  ],
  "category": "owner",
  "desc": "Membuat WhatsApp Channel/newsletter baru",
  "usage": ".createchannel <nama>|<deskripsi>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
