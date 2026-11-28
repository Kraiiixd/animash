// Fitur tools/ttsanime — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("tools/ttsanime", {
  "name": "ttsanime",
  "command": [
    "ttsanime",
    "ttsiko",
    "umamusume",
    "ttsanime-pick"
  ],
  "category": "tools",
  "desc": "Text-to-speech suara karakter Umamusume, Genshin Impact & Sanobawitch (147 karakter)",
  "usage": ".ttsanime <teks>  atau  .ttsanime <karakter>|<teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
