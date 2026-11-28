// Fitur profil/cekpremgc — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("user/cekpremgc", {
  "name": "cekpremgc",
  "command": [
    "cekpremgc",
    "cekgcprem",
    "statuspremgc",
    "limitgc",
    "energigc",
    "cekpremiumgc"
  ],
  "category": "profil",
  "desc": "Cek status premium grup (sisa waktu) beserta limit/energi kamu",
  "usage": ".cekpremgc\n.cekpremgc <link/id grup> (owner)",
  "owner": false,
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
