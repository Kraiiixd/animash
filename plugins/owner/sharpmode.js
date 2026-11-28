// Fitur owner/sharpmode — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/sharpmode", {
  "name": "sharpmode",
  "command": [
    "sharpmode",
    "sharpringan",
    "sharplight"
  ],
  "category": "owner",
  "desc": "Aktif/nonaktifkan mode ringan sharp (permanen)",
  "usage": ".sharpmode <on|off|status>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
