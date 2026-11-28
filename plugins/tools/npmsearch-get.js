// Fitur tools/npmsearch-get — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/npmsearch-get", {
  "name": "npmsearch-get",
  "command": [
    "npmsearch-get",
    "npmget",
    "getnpm"
  ],
  "category": "tools",
  "desc": "Lihat detail package NPM + link download",
  "usage": ".npmsearch-get <nama package>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
