// Fitur search/spotifyplay — kode inti di engine/engine5
module.exports = require('../../lib/engine/engine5').plugin("search/spotifyplay", {
  "name": "spotifyplay",
  "command": [
    "spotifyplay"
  ],
  "category": "search",
  "desc": "Fitur spotifyplay <judul>",
  "usage": ".spotifyplay <judul>",
  "limit": true
})
