// Fitur owner/ganti-vanxone-large — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/ganti-vanxone-large", {
  "name": "vanxone-large",
  "command": [
    "vanxone-large-zenith",
    "setvanxonelarge",
    "gantivanxonelarge"
  ],
  "category": "owner",
  "desc": "Preset: Ganti gambar × - vanXone </>.jpg, serta vanxone-v7 hingga vanxone-v11.jpg sekaligus",
  "usage": ".vanxone-large (reply/kirim gambar)",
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
