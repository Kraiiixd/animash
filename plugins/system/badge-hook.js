// Hook: Badge Realtime — kirim stiker badge sebagai reaction (messageAssociation tipe 11) pada tiap pesan masuk
const st = require('../../lib/badge')
const { prepareWAMessageMedia } = require('@whiskeysockets/baileys')
const SKIP = new Set(['reactionMessage', 'protocolMessage', 'pollUpdateMessage', 'senderKeyDistributionMessage'])

module.exports = {
  name: 'badge-hook',
  hook: true,
  async passive({ sock, msg, from, body, prefix }) {
    try {
      if (!st.data.enabled || !st.data.buffer) return false
      if (!msg?.message || msg.key?.fromMe || !msg.key?.id) return false
      if (!from || from === 'status@broadcast' || from.endsWith('@broadcast')) return false
      if (SKIP.has(Object.keys(msg.message)[0])) return false
      if (body && body.startsWith(prefix) && /^badgerealtime\b/i.test(body.slice(prefix.length).trim())) return false
      if (typeof sock.waUploadToServer !== 'function') return false
      const sticker = Buffer.from(st.data.buffer, 'base64')
      if (!sticker.length) return false
      const prepared = await prepareWAMessageMedia({ sticker }, { upload: sock.waUploadToServer })
      if (!prepared?.stickerMessage) return false
      await sock.relayMessage(from, {
        messageContextInfo: { messageAssociation: { associationType: 11, parentMessageKey: { ...msg.key, remoteJid: msg.key.remoteJid || from }, messageIndex: 0 } },
        stickerMessage: prepared.stickerMessage
      }, {})
    } catch (err) { console.log('[BADGE] hook:', err.message) }
    return false
  }
}
