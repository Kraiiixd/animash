// lib/badge.js — pengaturan Badge Realtime (stiker badge dikirim sebagai reaction ke tiap pesan masuk)
'use strict'
module.exports = require('./jstore').open('badge', { enabled: false, buffer: '', isAnimated: false, updatedAt: 0 })
