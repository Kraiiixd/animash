// Fitur engine3/owner/capprem — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("owner/capprem", {
  "name": "capprem",
  "command": [
    "capprem",
    "cappremium"
  ],
  "category": "owner",
  "desc": "Mengecap banyak fitur sekaligus menjadi premium",
  "usage": ".capprem <nama_fitur1> <nama_fitur2> ...",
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
