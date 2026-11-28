// Fitur canvas/fakeml — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("canvas/fakeml", {
  "name": "fakeml",
  "command": [
    "fakeml",
    "mlbbfake",
    "mlcard",
    "mlfake"
  ],
  "category": "image",
  "desc": "Membuat fake ML profile card",
  "usage": ".fakeml <nama> (reply/kirim foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
