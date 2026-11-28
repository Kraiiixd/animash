// Fitur owner/ganti-vx-mp4 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-mp4", {
  "name": "ganti-vx.mp4",
  "command": [
    "ganti-vx.mp4",
    "gantivxvideo",
    "setvxvideo"
  ],
  "category": "owner",
  "desc": "Ganti video vx.mp4",
  "usage": ".ganti-vx.mp4 (reply/kirim video atau URL)",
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
