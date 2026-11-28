// Fitur owner/setidgcjadibot — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/setidgcjadibot", {
  "name": "setidgcjadibot",
  "command": [
    "setidgcjadibot",
    "setidgcinfobot",
    "setgcjadibot",
    "setidgcinfo",
    "setgcinfojadibot"
  ],
  "category": "owner",
  "desc": "Set ID grup info/notif jadibot (config.jadibotNotif.groupId) langsung dari WhatsApp",
  "usage": ".setidgcjadibot [id_grup] | .setidgcjadibot info | .setidgcjadibot del",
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
