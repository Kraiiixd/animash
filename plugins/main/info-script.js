/**
 * Kaguya Multi Device — WhatsApp & Tele Bot
 *
 * Library      : whiskeysockets baileys
 * Type         : Plugins | ESM Modules
 * Command      : .infosc  — info script + tombol link Channel WhatsApp & Thanks To (gambar HD di header)
 *
 */

import sharp from 'sharp'
import { buttonsToText } from '../../lib/platform/wa.js'

const THUMB_URL = 'https://cdn.zass.in/NREOIOnmis.jpg'
const CHANNEL_URL = 'https://whatsapp.com/channel/0029VabymHd4CrfnqPLPzk3n'
const TITLE = '「 𝐊𝐚𝐠𝐮𝐲𝐚 𝐌𝐃 • 𝐒𝐜𝐫𝐢𝐩𝐭 」\n'
const FOOTER = '🩷 YannRzy Tech • Kaguya MD'
const BUTTON_TEXT = '🌸 Channel WhatsApp'
const BUTTON_TQTO_TEXT = '💝 Thanks To'
const BUTTON_TQTO_ID = '.tqto'
const TEXT = `🌸 *INFO SCRIPT KAGUYA MD*

Hai, hai~! 👀✨

❏ Lagi cari script bot WhatsApp yang keren?

❏ Script *Kaguya MD* tersedia dan selalu mendapatkan update terbaru melalui Channel WhatsApp.

❏ Di channel tersedia:
• Update fitur terbaru 🚀
• Informasi script 📜
• Perbaikan bug 🔧
• Pengumuman penting 📢

❏ Tekan tombol di bawah untuk melihat informasi lebih lanjut yaa~ 🌸

✨ Arigatou sudah mampir! `

async function getThumb(url) {
    try {
        const res = await fetch(url, { signal: AbortSignal.timeout(15_000) })
        if (!res.ok) return null
        const raw = Buffer.from(await res.arrayBuffer())
        return await sharp(raw)
            .resize(1280, 720, { fit: 'cover', position: 'center' })
            .jpeg({ quality: 90 })
            .toBuffer()
    } catch {
        return null
    }
}

let handler = async (m, { sock }) => {
    const buttons = [
        { type: 'url', text: BUTTON_TEXT, url: CHANNEL_URL },
        { type: 'reply', text: BUTTON_TQTO_TEXT, id: BUTTON_TQTO_ID }
    ]
    const image = await getThumb(THUMB_URL)

    try {
        return await sock.sendButtons(m.chat, {
            title: TITLE,
            text: TEXT,
            footer: FOOTER,
            buttons,
            ...(image ? { image } : {})
        }, { quoted: m })
    } catch (e) {
        console.error('[ScriptError]', e?.message || e)
        // tombol gagal terkirim (mis. Telegram) → teks biasa + link
        const text = `${TEXT}\n\n${buttonsToText(buttons)}`.trim()
        return sock.sendMessage(m.chat, image ? { image, caption: text } : { text }, { quoted: m })
            .catch((err) => console.error('[INFOSC]', err?.message || err))
    }
}

handler.command = ['infosc', 'script', 'sc', 'getsc']
handler.tags = ['main']
handler.help = ['infosc']

export default handler