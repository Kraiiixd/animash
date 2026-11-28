// Fitur vps/createvps — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("vps/createvps", {
  "name": "vps1g1c",
  "command": [
    "vps1g1c",
    "vps2g1c",
    "vps2g2c",
    "vps4g2c",
    "vps8g4c"
  ],
  "category": "vps",
  "desc": "Create DigitalOcean VPS",
  "usage": ".vps1g1c <hostname>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
