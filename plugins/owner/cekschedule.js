// Fitur owner/cekschedule — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/cekschedule", {
  "name": "cekschedule",
  "command": [
    "cekschedule",
    "cekscheduler",
    "schedulerstatus",
    "schedstatus"
  ],
  "category": "owner",
  "desc": "Melihat status semua scheduler bot",
  "usage": ".cekschedule",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
