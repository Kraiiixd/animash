// Fitur converter/tokvid — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("converter/tokvid", {
  "name": "tokvid",
  "command": [
    "tokvid",
    "imagetovideo",
    "phototovideo",
    "itv"
  ],
  "category": "converter",
  "desc": "Gabungkan foto dan lagu menjadi video",
  "usage": ".tokvid (reply foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
