// Fitur group/addtoxic — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/addtoxic", {
  "name": "addtoxic",
  "command": [
    "addtoxic",
    "tambahtoxic",
    "addkata"
  ],
  "category": "group",
  "desc": "Tambah kata toxic ke daftar",
  "usage": ".addtoxic <kata>",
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
