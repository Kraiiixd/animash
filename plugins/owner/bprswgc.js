// Fitur owner/bprswgc — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/bprswgc", {
  "name": "bprswgc",
  "command": ["bprswgc", "bprgc", "bprgrup"],
  "category": "owner",
  "desc": "BPR status grup (swgc) ke satu grup: tiap member menerima status berisi foto profilnya sendiri",
  "usage": ".bprswgc [pesan]",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": { "apikeys": [], "scrapers": [], "assets": [] }
})
