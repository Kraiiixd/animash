// Fitur canvas/ektp — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/ektp", {
  "name": "ektp",
  "command": [
    "ektp",
    "ktp"
  ],
  "category": "image",
  "desc": "Bikin gambar e-KTP palsu",
  "usage": ".ektp <nik>|<nama>|<tanggalLahir> (reply/kirim foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
