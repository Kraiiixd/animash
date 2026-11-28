// Fitur tools/remix — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/remix", {
  "name": "remix",
  "command": [
    "remix",
    "loadfrom",
    "rebuild",
    "editmsg"
  ],
  "category": "tools",
  "desc": "Round-trip edit — reply pesan interaktif (Button/ButtonV2/Carousel/AIRich) hasil bot lalu rekonstruksi via loadFrom()",
  "usage": ".remix (reply pesan bot)\n.remix -list\n.remix -add <teks>\n.remix -delete <id>\n.remix -addbutton <teks>",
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
