// Fitur owner/ganti-vx-reply-v4-mp4 — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/ganti-vx-reply-v4-mp4", {
  "name": "ganti-vx-reply-v4.mp4",
  "command": [
    "ganti-vx-reply-v4.mp4",
    "gantivxreplyv4",
    "setvxreplyv4"
  ],
  "category": "owner",
  "desc": "Ganti video vx-reply-v4.mp4",
  "usage": ".ganti-vx-reply-v4.mp4 (reply/kirim video atau URL)",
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
