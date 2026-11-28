// Fitur owner/reactevent — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/reactevent", {
  "name": "reactevent",
  "command": [
    "reactevent",
    "revent"
  ],
  "category": "owner",
  "desc": "Atur auto react buat event grup (member masuk/keluar/ganti deskripsi)",
  "usage": ".reactevent <on|off|add|del|list> [emoji]",
  "owner": true,
  "group": true,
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
