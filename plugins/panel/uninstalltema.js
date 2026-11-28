// Fitur panel/uninstalltema — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/uninstalltema", {
  "name": "uinstalltema",
  "command": [
    "uinstalltema",
    "uninstalltema",
    "removetema",
    "hapustema"
  ],
  "category": "panel",
  "desc": "Uninstall tema Pterodactyl via SSH",
  "usage": ".uinstalltema <ip>|<password>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 60,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
