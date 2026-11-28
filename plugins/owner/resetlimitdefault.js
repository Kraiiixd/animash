// Fitur owner/resetlimitdefault — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/resetlimitdefault", {
  "name": "resetlimitdefault",
  "command": [
    "resetlimitdefault",
    "defaultlimitreset"
  ],
  "category": "owner",
  "desc": "Reset default limit ke config asli",
  "usage": ".resetlimitdefault",
  "owner": true,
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
