// Adapter engine 8 — fitur tambahan (inti di engine/engine8/plugins/<kategori>/<nama>.js), memakai adapter engine3
// (m bergaya × - vanXone </>, sock tambahan, limit/energi, cooldown, database) tetapi memuat kode dari folder engine8.
'use strict'
const path = require('path')
const e3 = require('./engine3')
const tag = require('./rank')
const ROOT = path.join(__dirname, '..', '..', 'engine', 'engine8')
const RANK = 10 // setelah semua fitur asli dan engine lain: tidak pernah menimpa command yang sudah ada
module.exports = {
  plugin: tag(RANK, (rel, meta) => e3.plugin(rel, meta, ROOT)),
  hook: tag(RANK, (items) => e3.hook(items, ROOT)),
  ROOT
}
