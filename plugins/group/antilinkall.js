// Fitur group/antilinkall — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/antilinkall", {
  "name": "antilinkall",
  "command": [
    "antilinkall",
    "alall",
    "antialllink"
  ],
  "category": "group",
  "desc": "Anti semua jenis link (deteksi domain extension)",
  "usage": ".antilinkall <on/off/metode> [kick/remove]",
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
