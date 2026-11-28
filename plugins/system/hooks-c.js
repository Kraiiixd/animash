// Fitur _hooks — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').hook([
  {
    "rel": "game/mobastrategi",
    "fns": [
      "answerHandler"
    ]
  },
  {
    "rel": "game/sambungkata",
    "fns": [
      "answerHandler"
    ]
  },
  {
    "rel": "other/tebakml",
    "fns": [
      "answerHandler"
    ]
  },
  {
    "rel": "game/caklontong",
    "fns": [
      "answerHandler"
    ]
  },
  {
    "rel": "game/riddle",
    "fns": [
      "answerHandler"
    ]
  }
])
