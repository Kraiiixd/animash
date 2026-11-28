// Fitur canvas/menumedia — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("canvas/menumedia", {
  "name": "menumedia",
  "command": [
    "menumedia",
    "mediamenu",
    "listmenumedia"
  ],
  "category": "image",
  "desc": "Menu fitur media: IQC, VOS, dan VOSV2.",
  "usage": ".menumedia",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
