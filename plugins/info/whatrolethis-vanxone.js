// Fitur engine3/info/whatrolethis — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("info/whatrolethis", {
  "name": "whatrolethis",
  "command": [
    "whatrolethis",
    "whatrole",
    "cekrole",
    "cekakses"
  ],
  "category": "info",
  "desc": "Cek persyaratan akses banyak fitur sekaligus",
  "usage": ".whatrolethis <nama_fitur1> <nama_fitur2> ...",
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
