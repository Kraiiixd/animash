// Fitur panel/cadmin — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/cadmin", {
  "name": "cadminv1",
  "command": [
    "cadminv1",
    "cadminv2",
    "cadminv3",
    "cadminv4",
    "cadminv5",
    "createadminv1",
    "createadminv2",
    "createadminv3",
    "createadminv4",
    "createadminv5"
  ],
  "category": "panel",
  "desc": "Buat admin panel baru (v1-v5)",
  "usage": ".cadminv1 username atau .cadminv2 username,628xxx",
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
