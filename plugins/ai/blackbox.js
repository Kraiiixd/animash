// Fitur ai/blackbox — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("ai/blackbox", {
  "name": "vanxone-blackbox",
  "command": [
    "vanxone-blackbox",
    "blackbox",
    "bbox"
  ],
  "category": "ai",
  "desc": "Blackbox AI dari × - vanXone </>, dipasang sebagai plugin native × - vanXone </>",
  "usage": ".blackbox <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
