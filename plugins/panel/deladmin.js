// Fitur panel/deladmin — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/deladmin", {
  "name": "deladminv1",
  "command": [
    "deladminv1",
    "deladminv2",
    "deladminv3",
    "deladminv4",
    "deladminv5",
    "hapusadminv1",
    "hapusadminv2",
    "hapusadminv3",
    "hapusadminv4",
    "hapusadminv5"
  ],
  "category": "panel",
  "desc": "Hapus admin panel (v1-v5)",
  "usage": ".deladminv1 userid",
  "owner": false,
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
