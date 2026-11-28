// Fitur economy/leaderboardorkay — kode inti di engine/engine7
module.exports = require('../../lib/engine/engine7').plugin("economy/leaderboardorkay", {
  "name": "leaderboard-orang-kaya",
  "command": [
    "leaderboard-orang-kaya",
    "topkaya",
    "orangkaya",
    "lbkaya",
    "toprich",
    "leaderboardkaya"
  ],
  "category": "rpg",
  "desc": "Ranking orang paling kaya ala × - vanXone </> dengan dashboard keren 💰🔥",
  "usage": ".topkaya",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "cooldown": 10,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
