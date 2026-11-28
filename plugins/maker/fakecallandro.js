// Fitur maker/fakecallandro — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("maker/fakecallandro", {
  "name": "fakecallandro",
  "command": [
    "fakecallandro",
    "fcallandro",
    "fcalla"
  ],
  "category": "maker",
  "desc": "Membuat gambar fake incoming call Android dari foto",
  "usage": ".fakecallandro <nama>|<durasi>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
