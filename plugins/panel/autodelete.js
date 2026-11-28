// Fitur panel/autodelete — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/autodelete", {
  "name": "autodelete",
  "command": [
    "autodelete",
    "autodel",
    "checkinactive"
  ],
  "category": "panel",
  "desc": "Auto hapus server Pterodactyl yang tidak aktif selama 1 hari",
  "usage": ".autodelete [on/off/check/run/info/setup/reset/whitelist/servers]",
  "owner": true,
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
