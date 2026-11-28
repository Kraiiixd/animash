// Fitur owner/badge — ganti stiker badge (reply stiker) dan atur badge realtime on/off
const st = require('../../lib/badge')
const { getMedia, getContextInfo } = require('../../lib/utils')
const { normalizeMessageContent } = require('@whiskeysockets/baileys')

const react = (sock, from, msg, text) => sock.sendMessage(from, { react: { text, key: msg.key } }).catch(() => {})

module.exports = {
  name: 'badge',
  command: ['badge', 'badgerealtime'],
  category: 'owner',
  emoji: '🏷️',
  desc: 'Ganti stiker badge (reply stiker) dan aktifkan badge realtime: reaction stiker otomatis di tiap pesan masuk',
  usage: 'badge (reply stiker) | badgerealtime on/off',
  owner: true,
  run: async ({ sock, msg, from, args, command, prefix, reply }) => {
    if (command === 'badgerealtime') {
      const a = String(args[0] || '').toLowerCase()
      if (!['on', 'off'].includes(a)) return reply(`Status Badge Realtime: *${st.data.enabled ? 'ON' : 'OFF'}*\n\nGunakan:\n• *${prefix}badgerealtime on*\n• *${prefix}badgerealtime off*`)
      const next = a === 'on'
      if (st.data.enabled === next) return reply(`✗ Badge Realtime sudah ${next ? 'aktif' : 'nonaktif'} sebelumnya.`)
      if (next && !st.data.buffer) return reply(`✗ Belum ada stiker badge. Reply sebuah stiker dengan *${prefix}badge* dulu.`)
      st.data.enabled = next
      st.save()
      return reply(`✓ Badge Realtime berhasil ${next ? 'diaktifkan' : 'dinonaktifkan'}.`)
    }

    const quoted = normalizeMessageContent(getContextInfo(msg)?.quotedMessage)
    if (!quoted?.stickerMessage) return reply(`❌ Reply sebuah stiker untuk mengganti badge.\n\nAktifkan reaction otomatis dengan *${prefix}badgerealtime on*.`)
    await react(sock, from, msg, '⏱️')
    try {
      const media = await getMedia(sock, msg, ['stickerMessage'])
      if (!media?.buffer?.length) throw new Error('Gagal mengunduh file stiker.')
      const animated = !!media.info?.isAnimated
      st.data.buffer = media.buffer.toString('base64')
      st.data.isAnimated = animated
      st.data.updatedAt = Date.now()
      st.save()
      await react(sock, from, msg, '✅')
      return reply(`✅ *Badge berhasil diganti!*\n\n*Tipe:* ${animated ? 'Animasi 🎞️' : 'Statis 🖼️'}\n*Ukuran:* ${(media.buffer.length / 1024).toFixed(1)} KB\n\nGunakan *${prefix}badgerealtime on/off* untuk mengatur reaction otomatis.`)
    } catch (err) {
      await react(sock, from, msg, '❌')
      return reply(`❌ Gagal menyimpan badge: ${err.message}`)
    }
  }
}
