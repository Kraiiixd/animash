// Fitur tools/a2uidemo — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/a2uidemo", {
  "name": "a2uidemo",
  "command": [
    "a2uidemo",
    "uidemo",
    "a2ui-demo"
  ],
  "category": "tools",
  "desc": "Demo widget interaktif A2UI (card, checkbox, form, button)",
  "usage": ".a2uidemo\n.a2uidemo simple",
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
