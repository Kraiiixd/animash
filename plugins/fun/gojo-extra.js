// Fitur fun/gojo-extra — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("fun/gojo-extra", {
  "name": "gojoquote",
  "command": [
    "gojoquote",
    "gojofact",
    "gojohype",
    "gojopower",
    "gojotech"
  ],
  "category": "fun",
  "desc": "Fitur tema Gojo sederhana yang tidak tersedia di × - vanXone </>.",
  "usage": ".gquote",
  "owner": false,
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
