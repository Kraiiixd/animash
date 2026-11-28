// Fitur panel/mypanel — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/mypanel", {
  "name": "mypanel",
  "command": [
    "mypanel",
    "panelku"
  ],
  "category": "panel",
  "desc": "Lihat panel pterodactyl milik kamu",
  "usage": ".mypanel",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
