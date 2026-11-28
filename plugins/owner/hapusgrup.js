// Fitur owner/hapusgrup — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/hapusgrup", {
  "name": "hapusgrup",
  "command": [
    "hapusgrup",
    "deletegrup",
    "delgrup"
  ],
  "category": "owner",
  "desc": "Keluar dari grup / hapus grup",
  "usage": ".hapusgrup (di dalam grup) atau .hapusgrup <jid>",
  "owner": true,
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
