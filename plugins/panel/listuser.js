// Fitur panel/listuser — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/listuser", {
  "name": "listuserv1",
  "command": [
    "listuserv1",
    "listuserv2",
    "listuserv3",
    "listuserv4",
    "listuserv5",
    "usersv1",
    "usersv2",
    "usersv3",
    "usersv4",
    "usersv5",
    "listpanelv1",
    "listpanelv2",
    "listpanelv3",
    "listpanelv4",
    "listpanelv5"
  ],
  "category": "panel",
  "desc": "List semua user di panel (v1-v5)",
  "usage": ".listuserv1 atau .listuserv2",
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
