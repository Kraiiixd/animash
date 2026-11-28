// Fitur group/hapusabsen — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/hapusabsen", {
  "name": "hapusabsen",
  "command": [
    "hapusabsen",
    "deleteabsen",
    "tutupabsen",
    "closeabsen",
    "resetabsen"
  ],
  "category": "group",
  "desc": "Hapus/tutup sesi absen (admin only)",
  "usage": ".hapusabsen",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
