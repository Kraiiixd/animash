// Fitur group/antilinkgc — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/antilinkgc", {
  "name": "antilinkgc",
  "command": [
    "antilinkgc",
    "algc",
    "antilinkgrup"
  ],
  "category": "group",
  "desc": "Anti link WhatsApp (grup, saluran, wa.me)",
  "usage": ".antilinkgc <on/off/metode> [kick/remove]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": true,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
