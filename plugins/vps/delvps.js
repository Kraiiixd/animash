// Fitur vps/delvps — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("vps/delvps", {
  "name": "delvps",
  "command": [
    "delvps",
    "deldroplet",
    "deletevps"
  ],
  "category": "vps",
  "desc": "Hapus VPS DigitalOcean",
  "usage": ".delvps <id>",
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
