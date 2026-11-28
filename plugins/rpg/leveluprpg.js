// Fitur rpg/leveluprpg — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("rpg/leveluprpg", {
  "name": "leveluprpg",
  "command": [
    "leveluprpg",
    "lvluprpg",
    "rpglevelup"
  ],
  "category": "rpg",
  "desc": "Toggle notifikasi level up RPG",
  "usage": ".leveluprpg <on/off>",
  "owner": false,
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
