// Fitur group/antitoxic — didaftarkan lewat wrapper (sebelumnya tidak terdaftar), kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/antitoxic", {
  "name": "toxic",
  "command": [
    "toxic",
    "antitoxik"
  ],
  "category": "group",
  "desc": "Anti kata toxic di grup (on/off)",
  "usage": ".toxic",
  "owner": false,
  "group": true,
  "admin": true,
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
