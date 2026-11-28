// Fitur owner/setidgcbackup — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/setidgcbackup", {
  "name": "setidgcbackup",
  "command": [
    "setidgcbackup",
    "setidgc",
    "setgcbackup"
  ],
  "category": "owner",
  "desc": "Set ID grup tujuan .backup (config.idgc) langsung dari WhatsApp",
  "usage": ".setidgcbackup [id_grup] | .setidgcbackup info | .setidgcbackup del",
  "owner": true,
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
