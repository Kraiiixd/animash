// Fitur tools/typewriter — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/typewriter", {
  "name": "typewriter",
  "command": [
    "typewriter",
    "stream",
    "streamtext",
    "ngetik"
  ],
  "category": "tools",
  "desc": "Demo efek streaming/mengetik — satu pesan teks diedit bertahap pakai fitur native WhatsApp message edit (protocolMessage type 14), tanpa reply/quote dan tanpa tag AI Bot.",
  "usage": ".typewriter <teks>\n.typewriter -speed <ms> <teks>\n.typewriter -chunk <jumlah kata> <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 8,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
