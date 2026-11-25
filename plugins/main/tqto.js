/**
 * Kaguya Multi Device — WhatsApp & Tele Bot
 * Feature: Thanks To / Credits (link preview besar)
 * Type: Plugins | ESM Modules
 * Letakkan di: plugins/main/tqto.js
 */

import sharp from 'sharp'
import { prepareWAMessageMedia } from '@whiskeysockets/baileys'

const THUMB_URL = 'https://cdn.zass.in/NREOIOnmis.jpg'
const URL = 'https://devcukurukuk.biz.id'

const CAPTION = `╭━━━〔 ✦ PROJECT CREDITS ✦ 〕━━━⬣

> "Open Source is built by people,
> not by code."

◈ Founder
• YannRzy Tech

◈ Base
• Zass Desuta

◈ Library
• whiskeysockets/baileys/7.0.0-rc14

◈ Contributors
• ZansPiw
• Kadokun
• Hilman
• SXZnightmare
• Zenz (ZenzzXD)
• SkyWalker
• Nekolabs
• ZELAPI
• Kaizen API
• Faa API
• Baileys
• All Contributors

◈ Infrastructure
• API Providers
• VPS Providers
• Testers

◈ Special Thanks
• All Supporters
• All Users
• My Family
• Everyone who helped this project grow.

━━━━━━━━━━━━━━━━━━━━━━

*"Every line of code has a story.
Thanks for being part of it."* ❤️
`

let handler = async (m, { sock, reply }) => {
    const text = `${URL}${'​'.repeat(400)}\n\n${CAPTION}`

    try {
        const thumb = await getThumb(THUMB_URL)
        const highQualityThumbnail = await createHighQualityThumbnail(sock, thumb)

        return await sock.sendMessage(
            m.chat,
            {
                text,
                linkPreview: {
                    'matched-text': URL,
                    matchedText: URL,
                    canonicalUrl: URL,
                    title: '「 𝐊𝐚𝐠𝐮𝐲𝐚 𝐌𝐃 • 𝐂𝐫𝐞𝐝𝐢𝐭𝐬 」',
                    description: 'Special Thanks & Contributors',
                    previewType: 0,
                    jpegThumbnail: thumb,
                    highQualityThumbnail,
                    thumbnailUrl: THUMB_URL,
                    linkPreviewMetadata: {
                        linkMediaDuration: 0,
                        socialMediaPostType: 4
                    }
                },
                favicon: { url: THUMB_URL }
            },
            { quoted: m }
        )
    } catch (e) {
        console.log('[tqto] gagal kirim link preview:', e.message)
        return reply(CAPTION.trim())
    }
}

handler.help = ['tqto']
handler.tags = ['main']
handler.command = ['tqto', 'thanks', 'credits']

export default handler

async function getThumb(url) {
    try {
        const res = await fetch(url)
        const raw = Buffer.from(await res.arrayBuffer())
        return await sharp(raw)
            .resize(1280, 720, { fit: 'cover', position: 'center' })
            .jpeg({ quality: 90 })
            .toBuffer()
    } catch {
        return Buffer.alloc(0)
    }
}

async function createHighQualityThumbnail(sock, thumb) {
    try {
        if (!thumb.length) return null
        const { imageMessage } = await prepareWAMessageMedia(
            { image: thumb },
            { upload: sock.waUploadToServer, mediaTypeOverride: 'thumbnail-link' }
        )
        imageMessage.width = 1280
        imageMessage.height = 720
        return imageMessage
    } catch {
        return null
    }
}
