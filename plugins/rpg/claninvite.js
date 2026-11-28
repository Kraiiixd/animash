// Fitur clan/claninvite — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("clan/claninvite", {
  "name": "claninvite",
  "command": [
    "claninvite",
    "inviteclan"
  ],
  "category": "rpg",
  "desc": "Invite & langsung tambahkan user ke clan",
  "usage": ".claninvite @user",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
