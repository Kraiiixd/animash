// Fitur tools/removebg — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("tools/removebg", {
  "name": "removebg",
  "command": [
    "rmbg",
    "nobg",
    "hapusbg"
  ],
  "category": "tools",
  "desc": "Menghapus background gambar",
  "usage": ".removebg (reply gambar)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
