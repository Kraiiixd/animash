// Fitur owner/otp — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("owner/otp", {
  "name": "vanxone-otp",
  "command": [
    "vanxone-otp",
    "otpmenu",
    "otplayanan",
    "otpprofile",
    "otporder",
    "otpgetorder",
    "otpsms",
    "otpcancel",
    "otpcancelsms"
  ],
  "category": "owner",
  "desc": "Layanan OTP × - vanXone </> dengan API dan key yang dipindahkan ke config × - vanXone </>",
  "usage": ".otpmenu / .otplayanan / .otporder <id> / .otpgetorder <id> / .otpsms <id> / .otpcancel <id>",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 2,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
