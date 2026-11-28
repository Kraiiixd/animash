// Fitur fun/soulmatch — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("fun/soulmatch", {
  "name": "soulmatch",
  "command": [
    "soulmatch"
  ],
  "category": "fun",
  "desc": "Cek kecocokan jiwa dengan seseorang",
  "usage": ".soulmatch nama1|nama2",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
