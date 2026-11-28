// Fitur owner/cat — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("owner/cat", {
  "name": "cat",
  "command": [
    "cat",
    "readfile",
    "catfile"
  ],
  "category": "owner",
  "desc": "Membaca isi file teks dan mengirimkannya sebagai teks, code block, atau VanXone Rich Code.",
  "usage": ".cat [-text|-code|-snip|-vx] (reply file/teks)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
