// Fitur owner/clearspouse — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/clearspouse", {
  "name": "clearspouse",
  "command": [
    "clearspouse",
    "clearmarry",
    "resetspouse",
    "resetmarry"
  ],
  "category": "owner",
  "desc": "Clear data spouses user tertentu (owner only)",
  "usage": ".clearspouse @user",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
