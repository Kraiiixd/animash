// Fitur tools/setname — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("tools/setname", {
  "name": "setnamebot",
  "command": [
    "setbotnama"
  ],
  "category": "tools",
  "desc": "Mengubah nama profil bot",
  "usage": ".setname <nama baru>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
