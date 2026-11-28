// Fitur engine3/owner/setmenucat — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/setmenucat", {
  "name": "setmenucat",
  "command": [
    "setmenucat",
    "menucatvariant",
    "menucatstyle"
  ],
  "category": "owner",
  "desc": "Mengatur variant tampilan menucat",
  "usage": ".setmenucat <v1-v2, v5>",
  "owner": true,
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
