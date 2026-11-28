// Fitur panel/listadmin — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/listadmin", {
  "name": "listadminv1",
  "command": [
    "listadminv1",
    "listadminv2",
    "listadminv3",
    "listadminv4",
    "listadminv5",
    "adminsv1",
    "adminsv2",
    "adminsv3",
    "adminsv4",
    "adminsv5"
  ],
  "category": "panel",
  "desc": "List semua admin panel (v1-v5)",
  "usage": ".listadminv1 atau .listadminv2",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
