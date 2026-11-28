// Fitur tools/vocalremover — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/vocalremover", {
  "name": "vocalremover",
  "command": [
    "vocalremover",
    "vocal",
    "removevocal",
    "instrumental",
    "novocal"
  ],
  "category": "tools",
  "desc": "Hapus vokal dari audio/video — hasilkan musik instrumental",
  "usage": ".vocalremover [reply audio/video] [center|soft|highcut]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 60,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
