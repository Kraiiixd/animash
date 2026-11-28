// Fitur owner/ganti-vx-large — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-large", {
  "name": "vx-large",
  "command": [
    "vx-large",
    "setvxlarge",
    "gantivxlarge"
  ],
  "category": "owner",
  "desc": "Preset: Ganti gambar vx.jpg, serta vx-v7 hingga vx-v11.jpg sekaligus",
  "usage": ".vx-large (reply/kirim gambar atau URL)",
  "owner": true,
  "group": false,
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
