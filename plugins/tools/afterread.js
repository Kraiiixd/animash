// Fitur tools/afterread — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/afterread", {
  "name": "afterread",
  "command": [
    "afterread"
  ],
  "category": "tools",
  "desc": "Mengirim pesan teks yang akan hancur beberapa detik setelah dibaca",
  "usage": ".afterread <detik> <pesan>",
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
