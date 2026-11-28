// Fitur ai/vanxoneaivn — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("ai/vanxoneaivn", {
  "name": "vanxoneaivn",
  "command": [
    "vanxoneaivn",
    "vanxonevn",
    "aivn"
  ],
  "category": "ai",
  "desc": "Ngobrol sama × - vanXone </>, jawabannya dalam bentuk voice note berbahasa Jepang. Wajib pilih gaya bicara -1 (idol ceria) atau -2 (sisi asli Ai, tenang & dingin). Tambah ",
  "usage": ".vanxoneaivn <-1/-2> [-]<teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 8,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
