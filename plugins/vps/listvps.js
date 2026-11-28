// Fitur vps/listvps — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("vps/listvps", {
  "name": "listvps",
  "command": [
    "listvps",
    "listdroplet",
    "vpslist"
  ],
  "category": "vps",
  "desc": "List semua VPS DigitalOcean",
  "usage": ".listvps",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
