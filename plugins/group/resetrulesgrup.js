// Fitur group/resetrulesgrup — kode inti di engine/engine3
module.exports = require('../../lib/engine/engine3').plugin("group/resetrulesgrup", {
  "name": "resetrulesgrup",
  "command": [
    "resetrulesgrup",
    "resetgrouprules"
  ],
  "category": "group",
  "desc": "Reset rules grup ke default (admin only)",
  "usage": ".resetrulesgrup",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
