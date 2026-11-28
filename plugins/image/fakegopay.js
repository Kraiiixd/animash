// Fitur canvas/fakegopay — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/fakegopay", {
  "name": "fakegopay",
  "command": [
    "fakegopay"
  ],
  "category": "image",
  "desc": "Membuat canvas fake gopay",
  "usage": ".fakegopay <saldo>|<coin>|<terpakai>|<bulan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
