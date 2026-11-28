// Fitur sticker/bratblueai — kode inti di engine/engine1
module.exports = require('../../lib/engine/engine1').plugin("sticker/bratblueai", {
  "name": "bratblueai",
  "command": [
    "bratblueai",
    "bratblue",
    "bratai",
    "bratchara"
  ],
  "category": "sticker",
  "desc": "Hehe~ Ai buatin sticker karakter Blue Archive dengan speech bubble brat style~ ⭐",
  "usage": ".bratblueai <teks kamu>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
