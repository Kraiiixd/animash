// Fitur tools/cjstoesm — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("tools/cjstoesm", {
  "name": "cjstoesm",
  "command": [
    "cjstoesm",
    "cjs2esm",
    "cjsconvert"
  ],
  "category": "tools",
  "desc": "Convert CommonJS ke ESM (ES Modules)",
  "usage": ".cjstoesm <reply kode>",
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
