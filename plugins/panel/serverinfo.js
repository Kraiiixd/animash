// Fitur panel/serverinfo — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/serverinfo", {
  "name": "serverinfov1",
  "command": [
    "serverinfov1",
    "serverinfov2",
    "serverinfov3",
    "serverinfov4",
    "serverinfov5",
    "sinfov1",
    "sinfov2",
    "sinfov3",
    "sinfov4",
    "sinfov5"
  ],
  "category": "panel",
  "desc": "Info detail server (v1-v5)",
  "usage": ".serverinfov1 serverid",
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
