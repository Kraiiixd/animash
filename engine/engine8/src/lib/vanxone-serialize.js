// engine3 + decodeJid (tambahan)
import { jidDecode } from '@whiskeysockets/baileys'
export * from '../../../engine3/src/lib/vanxone-serialize.js'
export { default } from '../../../engine3/src/lib/vanxone-serialize.js'
export function decodeJid(jid) {
  if (!jid) return jid
  if (/:\d+@/gi.test(jid)) {
    const d = jidDecode(jid) || {}
    return (d.user && d.server && d.user + '@' + d.server) || jid
  }
  return jid
}
