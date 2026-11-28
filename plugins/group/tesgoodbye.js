// Fitur group/tesgoodbye — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("group/tesgoodbye", {
  "name": "tesgoodbye",
  "command": [
    "tesgoodbye",
    "testgoodbye",
    "tesgb",
    "cekgoodbye"
  ],
  "category": "group",
  "desc": "Preview/test tampilan goodbye message di grup ini",
  "usage": ".tesgoodbye [@user]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
