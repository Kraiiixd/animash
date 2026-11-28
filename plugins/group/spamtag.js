// Fitur group/spamtag — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("group/spamtag", {
  "name": "spamtag",
  "command": [
    "spamtag",
    "spammention"
  ],
  "category": "group",
  "desc": "Spam tag ke user tertentu (gunakan | untuk jumlah khusus)",
  "usage": ".spamtag @user (atau .spamtag @user | jumlah) (atau .spamtag @user teks)",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 15,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
