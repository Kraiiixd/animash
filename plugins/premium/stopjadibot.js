// Fitur premium/stopjadibot — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("premium/stopjadibot", {
  "name": "stopjadibot",
  "command": [
    "stopjadibot",
    "stopjbot",
    "endjadibot"
  ],
  "category": "premium",
  "desc": "Hentikan jadibot kamu",
  "usage": ".stopjadibot",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
