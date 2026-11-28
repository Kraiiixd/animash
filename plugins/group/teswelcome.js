// Fitur group/teswelcome — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("group/teswelcome", {
  "name": "teswelcome",
  "command": [
    "teswelcome",
    "testwelcome",
    "teswc",
    "cekwelcome"
  ],
  "category": "group",
  "desc": "Preview/test tampilan welcome message di grup ini",
  "usage": ".teswelcome [@user]",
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
