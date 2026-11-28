// Fitur owner/detailsewa — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/detailsewa", {
  "name": "detailsewa",
  "command": [
    "detailsewa",
    "sewadetail",
    "infosewa"
  ],
  "category": "owner",
  "desc": "Lihat detail satu grup sewa dan pilih aksi (renew/hapus)",
  "usage": ".detailsewa <id grup>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
