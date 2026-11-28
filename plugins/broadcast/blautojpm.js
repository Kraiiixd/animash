// Fitur jpm/blautojpm — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("jpm/blautojpm", {
  "name": "blautojpm",
  "command": [
    "blautojpm",
    "blacklistautojpm",
    "autojpmbl",
    "listblautojpm"
  ],
  "category": "broadcast",
  "desc": "Blacklist grup dari Auto JPM",
  "usage": ".blautojpm <add/del/list>",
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
