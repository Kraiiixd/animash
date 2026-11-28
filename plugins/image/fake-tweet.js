// Fitur image/fake-tweet — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("canvas/fake-tweet", {
  "name": "fake-tweet",
  "command": [
    "fake-tweet",
    "ftweet",
    "tweetfake"
  ],
  "category": "image",
  "desc": "Buat tweet palsu untuk hiburan",
  "usage": ".fake-tweet | nama | username | teks",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
