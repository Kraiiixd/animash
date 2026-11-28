// Fitur owner/jadibotplan — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("owner/jadibotplan", {
  "name": "jadibotplan",
  "command": [
    "jadibotplan",
    "setjadibotplan",
    "aturjadibot"
  ],
  "category": "owner",
  "desc": "Atur paket harga/durasi jadibot berbayar dan akses gratis manual",
  "usage": ".jadibotplan\n.jadibotplan add <kode> <durasi> <harga>\n.jadibotplan del <kode>\n.jadibotplan on / off\n.jadibotplan grant @user <durasi>\n.jadibotplan revoke @user\n.jadibotplan cek @user",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
