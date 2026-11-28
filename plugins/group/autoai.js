// Fitur group/autoai — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/autoai", {
  "name": "autoai",
  "command": [
    "autoai",
    "aai"
  ],
  "category": "group",
  "desc": "Toggle auto AI response untuk grup dengan pilihan text atau voice",
  "usage": ".autoai on/off --vanxonemode=<character|custom> --logic=<custom instruction> --type=<text|voice> --mode=<onlychat|assistant>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [
      "firefly"
    ],
    "scrapers": [],
    "assets": []
  }
})
