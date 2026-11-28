// Fitur store/jadibotbuy — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("store/jadibotbuy", {
  "name": "jadibotbuy",
  "command": [
    "jadibotbuy",
    "belijadibot",
    "jadibotplans"
  ],
  "category": "store",
  "desc": "Beli akses jadibot berbayar via QRIS, pilih durasi",
  "usage": ".jadibotbuy\n.jadibotbuy beli <kode>\n.jadibotbuy status\n.jadibotbuy cancel",
  "owner": false,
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
