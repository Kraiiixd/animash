// Fitur panel/listserver — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/listserver", {
  "name": "listserverv1",
  "command": [
    "listserverv1",
    "listserverv2",
    "listserverv3",
    "listserverv4",
    "listserverv5",
    "serversv1",
    "serversv2",
    "serversv3",
    "serversv4",
    "serversv5"
  ],
  "category": "panel",
  "desc": "List semua server di panel (v1-v5)",
  "usage": ".listserverv1 atau .listserverv2",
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
