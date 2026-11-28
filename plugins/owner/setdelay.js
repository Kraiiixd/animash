// Fitur owner/setdelay — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/setdelay", {
  "name": "setdelay",
  "command": [
    "setdelay",
    "delay",
    "setdelaybot",
    "botdelay"
  ],
  "category": "owner",
  "desc": "Mengatur delay respon bot (cooldown global)",
  "usage": ".setdelay <detik>",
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
