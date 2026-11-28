// Fitur random/cecanvietnam — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("random/cecanvietnam", {
  "name": "cecanvietnam",
  "command": [
    "cecanvietnam",
    "cewekvietnam",
    "cewekvn"
  ],
  "category": "asupan",
  "desc": "Random gambar cewek cantik Vietnam",
  "usage": ".cecanvietnam",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
