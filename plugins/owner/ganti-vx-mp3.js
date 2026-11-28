// Fitur owner/ganti-vx-mp3 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-mp3", {
  "name": "ganti-vx.mp3",
  "command": [
    "ganti-vx.mp3",
    "gantivxaudio",
    "setvxaudio"
  ],
  "category": "owner",
  "desc": "Ganti audio vx.mp3",
  "usage": ".ganti-vx.mp3 (reply/kirim audio atau URL)",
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
