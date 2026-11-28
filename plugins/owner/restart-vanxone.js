// Fitur engine3/owner/restart — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/restart", {
  "name": "restart",
  "command": [
    "reset",
    "reboot",
    "restartbot"
  ],
  "category": "owner",
  "desc": "Restart bot process (real restart)",
  "usage": ".restart",
  "owner": true,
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
