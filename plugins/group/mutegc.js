// Fitur group/mutegc — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/mutegc", {
  "name": "mutegc",
  "command": [
    "mutegc",
    "mutegrup",
    "blockbot",
    "lockbot"
  ],
  "category": "group",
  "desc": "Blokir command bot untuk member, hanya admin/owner yang bisa pakai",
  "usage": ".mutegc",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
