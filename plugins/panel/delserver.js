// Fitur panel/delserver — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/delserver", {
  "name": "delserverv1",
  "command": [
    "delserverv1",
    "delserverv2",
    "delserverv3",
    "delserverv4",
    "delserverv5",
    "hapusserverv1",
    "hapusserverv2",
    "hapusserverv3",
    "hapusserverv4",
    "hapusserverv5"
  ],
  "category": "panel",
  "desc": "Hapus server dari panel (v1-v5)",
  "usage": ".delserverv1 serverid",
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
