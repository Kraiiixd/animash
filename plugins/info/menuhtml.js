// Fitur main/menuhtml — kode inti di engine/engine4
module.exports = require('../../lib/engine/engine4').plugin("main/menuhtml", {
  "name": "menuhtml",
  "command": [
    "menuhtml",
    "htmlmenu",
    "menugamehtml"
  ],
  "category": "info",
  "desc": "Menu tombol untuk menjalankan semua game HTML × - vanXone </>",
  "usage": ".menuhtml",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
