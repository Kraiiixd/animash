// Fitur owner/sharetoch — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/sharetoch", {
  "name": "sharetoch",
  "command": [
    "sharetoch",
    "sharetosaluran"
  ],
  "category": "owner",
  "desc": "Share ke channel tanpa watermark",
  "usage": ".sharetoch (reply pesan)",
  "owner": true,
  "group": false,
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
