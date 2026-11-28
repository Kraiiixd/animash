// Fitur panel/gcseller — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/gcseller", {
  "name": "addgcsellerv1",
  "command": [
    "addgcsellerv1",
    "addgcsellerv2",
    "addgcsellerv3",
    "addgcsellerv4",
    "addgcsellerv5",
    "resetgcsellerv1",
    "resetgcsellerv2",
    "resetgcsellerv3",
    "resetgcsellerv4",
    "resetgcsellerv5"
  ],
  "category": "panel",
  "desc": "Daftarkan grup sebagai GC Seller panel (akses command create server)",
  "usage": ".addgcsellerv1 (di dalam grup)",
  "owner": true,
  "group": true,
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
