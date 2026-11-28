// Fitur group/cekononlyadmin — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("group/cekononlyadmin", {
  "name": "cekonlyadmin",
  "command": [
    "cekonlyadmin",
    "onlyadminstatus",
    "statusadminonly"
  ],
  "category": "group",
  "desc": "Cek status mode onlyadmin di grup",
  "usage": ".cekonlyadmin",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
