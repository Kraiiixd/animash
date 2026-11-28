// Fitur tools/upch2 — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("tools/upch2", {
  "name": "upch2",
  "command": [
    "upch2",
    "setchid2",
    "addchid2",
    "getchid2"
  ],
  "category": "tools",
  "desc": "Varian broadcast ke channel dari × - vanXone </>.",
  "usage": ".upch2 <teks>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
