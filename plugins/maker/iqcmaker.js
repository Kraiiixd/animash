// Fitur maker/iqcmaker — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/iqcmaker", {
  "name": "iqcmaker",
  "command": [
    "iqcmaker",
    "iqcm"
  ],
  "category": "maker",
  "desc": "Fitur IQC Fake Quote Maker via Kyzo API",
  "usage": ".iqcm <teks>|<replysender>|<replytext>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
