// Fitur owner/buatgrup — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/buatgrup", {
  "name": "buatgrup",
  "command": [
    "buatgrup",
    "creategroup",
    "newgroup"
  ],
  "category": "owner",
  "desc": "Buat grup baru",
  "usage": ".buatgrup <nama>|<nomor1,nomor2,...>|<durasi_menit>",
  "owner": true,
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
