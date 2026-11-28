// Fitur tools/smmstatus — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/smmstatus", {
  "name": "smmstatus",
  "command": [
    "smmstatus",
    "smmcek",
    "ceksmm",
    "orderstatus"
  ],
  "category": "tools",
  "desc": "Cek status pengerjaan order Suntik Sosmed (SMM)",
  "usage": ".smmstatus <order_id>",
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
