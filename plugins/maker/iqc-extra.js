// Fitur canvas/iqc — didaftarkan lewat wrapper (sebelumnya tidak terdaftar), kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/iqc", {
  "name": "qc2",
  "command": [
    "qc2"
  ],
  "category": "maker",
  "desc": "Kartu chat iPhone (iQC)",
  "usage": ".qc2",
  "owner": false,
  "group": false,
  "admin": false,
  "botAdmin": false,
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
