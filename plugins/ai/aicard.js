// Fitur ai/aicard — kode inti di engine/engine8
module.exports = require('../../lib/engine/engine8').plugin("ai/aicard", {
  "name": "aicard",
  "command": [
    "aicard",
    "aiportfolio",
    "a2ui",
    "cardai"
  ],
  "category": "ai",
  "desc": "Bikin kartu interaktif (a2ui widget) otomatis pakai Gemini AI dari deskripsi singkat",
  "usage": ".aicard <deskripsi diri/topik>\n(bisa reply/kirim gambar buat foto profil)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 15,
  "energi": 3,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
})
