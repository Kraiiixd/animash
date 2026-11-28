// Fitur owner/setbgwelcome — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/setbgwelcome", {
  "name": "setbgwelcome",
  "command": [
    "setbgwelcome",
    "bgwelcome",
    "changebgwelcome"
  ],
  "category": "owner",
  "desc": "Ganti background welcome/goodbye/statsgc",
  "usage": ".setbgwelcome set/del/info/reset",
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
