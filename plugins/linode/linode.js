// Fitur linode/linode — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("panel/linode", {
  "name": "linode2gb",
  "command": [
    "linode2gb",
    "linode4gb",
    "linode8gb",
    "linode16gb",
    "listlinode",
    "onlinode",
    "offlinode",
    "rebootlinode",
    "rebuildlinode",
    "delinode",
    "saldolinode",
    "sisalinode",
    "cekvpslinode"
  ],
  "category": "linode",
  "desc": "Linode VPS Management",
  "usage": ".linode2gb <label> | .listlinode | .onlinode <id> | dst",
  "owner": true,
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
