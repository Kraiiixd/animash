// Fitur vps/cekvps — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("vps/cekvps", {
  "name": "cekvps",
  "command": [
    "cekvps",
    "cekdroplet",
    "vpsstatus",
    "infovps"
  ],
  "category": "vps",
  "desc": "Cek detail VPS DigitalOcean",
  "usage": ".cekvps <id>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
