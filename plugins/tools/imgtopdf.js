// Fitur engine1/tools/imgtopdf — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("tools/imgtopdf", {
  "name": "imgtopdf",
  "command": [
    "imgtopdf",
    "imagepdf",
    "jpgpdf",
    "pngpdf",
    "webppdf",
    "mediapdf"
  ],
  "category": "tools",
  "desc": "Mengubah berbagai format gambar menjadi PDF",
  "usage": ".imgtopdf dengan reply gambar",
  "owner": false,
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
