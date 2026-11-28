// Fitur owner/otakatik — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/otakatik", {
  "name": "otakatik",
  "command": [
    "otakatik",
    "wip",
    "tinker"
  ],
  "category": "owner",
  "desc": "Tandain/lepas plugin sebagai ",
  "usage": ".otakatik <name/alias plugin>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
