// Fitur group/antiremove — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/antiremove", {
  "name": "antiremove",
  "command": [
    "antiremove",
    "antihapus",
    "ar"
  ],
  "category": "group",
  "desc": "Mengaktifkan/menonaktifkan anti hapus pesan di grup",
  "usage": ".antiremove <on/off>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
