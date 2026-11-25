/**

* Kaguya Multi Device — WhatsApp & Tele Bot
* 
* Library      : whiskeysockets baileys
* Type         : Plugins | ESM Modules
* Creator      : YannRzy Tech
* Recode       : (Your Name)
* 
* Developer Channels:
* • https://whatsapp.com/channel/0029VaoMGuLA89MbfGh62V16
*
* Info Update Kaguya Channels:
* • https://whatsapp.com/channel/0029VabymHd4CrfnqPLPzk3n
* 
* Copyright © YannRzy Tech 2026
* All Rights Reserved.
  */


import chalk from 'chalk'
import { cekLimit, initPlugins, matchPlugin, matchSub, routeSub, sendExample, parseCommand, primaryPrefix, runPassivePlugins, afkCheck, telegramHidden, isTelegramHidden, wajibDaftarOn, isRegisterFree, isRegisteredUser, promptRegister } from './lib/engine/plugins.js'
import { fiturWatch, fiturLog, fiturBlacklisted } from './lib/engine/features.js'
import { runDevtools } from './lib/core/system.js'
import { trackMisi } from './lib/engine/features.js'
import { trackBadge } from './lib/rpg/extra.js'
import { isOwnerNumber } from './lib/core/system.js'
import { credCtx } from './lib/core/usercreds.js'
import { groupGuard, getMeta, isAdminJid } from './lib/platform/wa.js'
import { isPremiumUser, isChatBanned, isUserBanned, recordCommand, isGroupRented, isGroupbotOn, isGroupAllowed } from './lib/core/data.js'

// command yang tetap boleh dipakai di grup yang belum menyewa
const SEWA_FREE = new Set(['sewa'])

// Mode self / public dipisah per platform:
//   WhatsApp -> global.public           Telegram -> global.publicTelegram
// (kalau publicTelegram belum diisi, Telegram mengikuti global.public)
global.isPublic = (platform) => platform === 'telegram'
    ? (global.publicTelegram === undefined ? global.public === true : global.publicTelegram === true)
    : global.public === true

const green = (t) => chalk.greenBright(t)
const blue = (t) => chalk.cyanBright(t)

await initPlugins()

// cetak log command masuk ke terminal (lengkap + banner ASCII + teks RGB)
// Banner & efek RGB diambil dari index.js (global.randomAscii / global.rainbowText).
// Matikan banner ASCII: global.logAscii = false di config.js
async function logMessage(isCmd, d) {
    const {
        sock, m, pushName, number, chatType, jid, prefix, command, text, mtype, body,
        isOwner, isTelegram, isGroup
    } = d

    const now = new Date()
    const time = now.toLocaleTimeString('id-ID')
    const date = now.toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })

    // nama grup + jumlah member (dari cache metadata, gagal = dilewati)
    let groupName = ''
    let members = 0
    if (isGroup && !isTelegram) {
        try {
            const meta = await getMeta(sock, jid)
            groupName = meta?.subject || ''
            members = meta?.participants?.length || 0
        } catch {}
    }

    const access = isOwner ? 'Owner' : 'User'
    const platform = isTelegram ? 'Telegram' : 'WhatsApp'
    const mode = global.isPublic(isTelegram ? 'telegram' : 'whatsapp') ? 'Public' : 'Self'

    const rows = [
        `┌─ [ ${isCmd ? 'COMMAND' : 'MESSAGE'} DETECTED ] ───`,
        `│ Bot      : ${global.namebot || 'Bot'} (${mode})`,
        `│ Platform : ${platform}`,
        `│ Tanggal  : ${date}`,
        `│ Waktu    : ${time}`,
        `│ User     : ${pushName || 'No Name'} (@${number})`,
        `│ Akses    : ${access}${m?.fromMe ? ' (akun bot)' : ''}`,
        `│ Room     : ${chatType} (${jid})`
    ]
    if (groupName) rows.push(`│ Grup     : ${groupName}${members ? ` (${members} member)` : ''}`)
    rows.push('┠─ [ DATA ] ───')

    if (isCmd) {
        rows.push(`│ Cmd      : ${prefix}${command}`)
        rows.push(`│ Prefix   : ${prefix || '-'}`)
        rows.push(`│ Args     : ${text || '-'}`)
    } else {
        rows.push(`│ Text     : ${body}`)
    }
    rows.push(`│ Type     : ${mtype || m?.mtype || m?.type || '-'}`)
    rows.push(`│ Msg ID   : ${m?.id || m?.key?.id || '-'}`)
    rows.push(`│ Panjang  : ${String(body || '').length} karakter`)
    rows.push('└───────────────────────────')

    // banner ASCII acak dari index.js (yangBacaHomo)
    let ascii = ''
    if (global.logAscii !== false && typeof global.randomAscii === 'function') {
        ascii = String(global.randomAscii()).replace(/^\n+|\n+$/g, '')
    }

    const out = [ascii, ascii ? '' : null, rows.join('\n')].filter(v => v !== null).join('\n')

    // satu console.log supaya tidak terselip log lain
    if (typeof global.rainbowText === 'function') {
        console.log(global.rainbowText(out) + '\n')
    } else {
        console.log((isCmd ? green : blue)(out) + '\n')
    }
}

// ═══════════════ SELF / PUBLIC BOT ═══════════════
// global.public = false (default): bot hanya merespon akun sendiri (fromMe) dan nomor
//   di global.owners. Pesan dari orang lain diabaikan total.
// global.public = true: semua orang bisa memakai bot. Command khusus owner / premium /
//   admin tetap dikunci, dan eval (=>, >, $) tetap hanya untuk owner.
// Owner Telegram: hanya ID numerik di global.telegram.owners (username bisa berpindah tangan,
// dan nomor owner WhatsApp sengaja tidak dipakai supaya tidak bisa bentrok dengan ID Telegram).
function isTelegramOwner(number) {
    const ids = [].concat(global.telegram?.owners || []).map(v => String(v).replace(/\D/g, '')).filter(Boolean)
    return ids.includes(String(number).replace(/\D/g, ''))
}

// fungsi utama: dipanggil tiap ada pesan baru dari index.js / jadibot
export const handler = async (sock, m) => {
    if (!m.message) return
    if (m.isBaileys) return // pesan yang dikirim bot sendiri
    if (global.botSentIds?.has(m.id)) return // cegah bot membalas pesannya sendiri

    const jid = m.chat
    if (!jid || jid === 'status@broadcast' || m.isNewsletter) return

    // Satu pesan bisa diterima dua socket kalau nomor jadibot sama dengan akun yang sudah
    // jalan (mis. nomor bot utama). Tanpa ini command jalan 2x dan salah satunya error
    // ("Tidak ada sesi jadibot aktif" setelah stopjadibot berhasil, dst).
    global.handledMsgs = global.handledMsgs || new Set()
    const selfId = String(sock.user?.id || '').split('@')[0].split(':')[0]
    const dedupeKey = `${selfId}|${jid}|${m.id}`
    if (global.handledMsgs.has(dedupeKey)) return
    global.handledMsgs.add(dedupeKey)
    if (global.handledMsgs.size > 1000) global.handledMsgs.delete(global.handledMsgs.values().next().value)

    const isGroup = m.isGroup
    // sender = identitas (nomor, sudah di-convert dari LID oleh lib/core/lid.js); jid tetap dipakai untuk kirim pesan
    const sender = isGroup ? (m.sender || m.key.participant) : (m.chatPn || jid)
    const number = sender?.split('@')[0] || '-'

    // platform: 'telegram' kalau pesan datang dari adapter Telegram, selain itu WhatsApp
    const isTelegram = sock.platform === 'telegram'

    const isOwner = m.fromMe || (isTelegram ? isTelegramOwner(number) : await isOwnerNumber(sock, number))

    // SEWA BOT: kalau global.sewamode aktif, grup yang belum menyewa (atau masa sewanya habis) tidak dilayani sama sekali,
    // termasuk penjaga grup. Hanya command sewa yang boleh. Owner selalu lolos.
    if (isGroup && !isTelegram && !isOwner && global.sewamode === true && !isGroupRented(jid)) {
        const early = parseCommand(m.body || '')
        if (!(early.isCmd && SEWA_FREE.has(early.command))) {
            if (early.isCmd) {
                const notices = (global.sewaNotice ||= new Map())
                if (Date.now() - (notices.get(jid) || 0) > 6 * 36e5) {
                    notices.set(jid, Date.now())
                    await m.reply('⛔ Grup ini belum menyewa bot atau masa sewanya sudah habis.\nKetik *' + (early.prefix || primaryPrefix() || '.') + 'sewa* untuk melihat paket dan cara sewa.').catch(() => null)
                }
            }
            return
        }
    }

    // antidelete / antiedit / anti sekali lihat GLOBAL (config.js -> global.fitur), grup & chat pribadi
    if (!isTelegram) await fiturWatch(sock, m)

    // penjaga grup (antilink, antitoxic, antispam, antidelete, autoreply) jalan untuk semua pengirim
    // (khusus WhatsApp: bergantung pada event & metadata grup WhatsApp)
    if (isGroup && !isTelegram) await groupGuard(sock, m, { isOwner })

    // GRUPBOT (.grupbot on): bot hanya melayani grup yang ada di daftar. Grup di daftar dilayani untuk SEMUA member
    // walau bot mode self. Grup di luar daftar diabaikan (kecuali owner). Private chat tetap ikut mode self/public.
    const grupbotOn = isGroup && !isTelegram && isGroupbotOn()
    const grupListed = grupbotOn && isGroupAllowed(jid)
    if (grupbotOn && !grupListed && !isOwner) return

    // mode self: orang lain diabaikan total. mode public: semua boleh lanjut. (dicek per platform)
    if (!isOwner && !grupListed && !global.isPublic(isTelegram ? 'telegram' : 'whatsapp')) return

    // pconly / gconly: bot hanya melayani private chat atau grup. Owner tetap dilayani supaya bisa mematikannya.
    if (!isOwner && ((global.pconly === true && isGroup) || (global.gconly === true && !isGroup))) return

    // user yang di-ban (.ban): diabaikan total kecuali owner. Penjaga grup di atas tetap jalan.
    if (!isOwner && await isUserBanned(sock, m, sender).catch(() => false)) return

    // grup yang di-banchat: bot tidak merespon siapa pun kecuali owner (supaya bisa .unbanchat).
    // Penjaga grup (antilink dst) di atas tetap jalan.
    if (isGroup && !isOwner && isChatBanned(jid)) return

    const body = m.body || ''
    const { isCmd, prefix, command, text } = parseCommand(body)

    // blacklist global (config.js -> global.fitur.blacklist): nomor / grup / command / kata diabaikan total, owner lolos
    if (await fiturBlacklisted(sock, m, { sender, command: isCmd ? command : '', text, isOwner })) return

    // AFK: user yang AFK kembali kalau mengirim pesan; pengirim yang menandai user AFK diberi tahu
    // (.afk sendiri dilewati supaya tidak langsung membatalkan AFK-nya)
    if (!isTelegram) await afkCheck(sock, m, { skip: isCmd && command === 'afk' })

    const chatType = isGroup ? 'Group' : 'Private'
    const reply = m.reply
    const example = (usage) => sendExample(sock, m, { prefix: isCmd ? prefix : primaryPrefix(), command: ctx.command, usage })

    if (isCmd) await logMessage(true, { sock, m, pushName: m.pushName, number, chatType, jid, prefix, command, text, body, isOwner, isTelegram, isGroup })

    // isPremium diisi ulang di bawah (setelah metadata grup tersedia) khusus untuk command
    const ctx = { sock, text, prefix, command, reply, example, sender, jid, isOwner, isAdmin: false, isPremium: isOwner, body, isCmd }

    if (body && await runDevtools(sock, m, ctx)) return

    if (!isCmd) {
        if (body) await runPassivePlugins(sock, m, ctx)
        return
    }

    let meta = null
    if (isGroup) {
        try {
            meta = await getMeta(sock, jid)
            ctx.isAdmin = isAdminJid(meta, sender, m.key.participantAlt, m.key.participantPn)
        } catch {
            ctx.isAdmin = false
        }
    }
    // owner selalu premium; user lain premium kalau terdaftar lewat .addprem dan belum kedaluwarsa
    ctx.isPremium = isOwner || await isPremiumUser(sock, m, sender, meta).catch(() => false)
    // akun sendiri dianggap admin supaya fitur group tidak menolak; WhatsApp tetap
    // menolak aksi admin sungguhan kalau akunmu bukan admin di grup itu
    if (m.fromMe) ctx.isAdmin = true

    // command utama dicari dulu; kalau tidak ada, cari plugin yang punya command itu sebagai sub-command
    // Telegram: plugin kategori rich / rpg / relationship / user / fun / clan tidak direspon sama sekali
    const tgHidden = isTelegram ? telegramHidden() : null
    const allPlugins = Object.values(global.plugins).filter(pl => !(tgHidden && isTelegramHidden(pl, tgHidden)))
    // sub-command kini ada di plugin.command; kalau namanya bentrok, plugin yang command UTAMA-nya cocok didahulukan
    const direct = allPlugins.filter(pl => matchPlugin(pl, command))
        .sort((a, b) => (Array.isArray(b.command) && b.command[0] === command) - (Array.isArray(a.command) && a.command[0] === command))
    const candidates = direct.length ? direct : allPlugins.filter(pl => matchSub(pl, command))

    for (const plugin of candidates) {
        // sub-command: `.acakan undi ...` -> plugin acakan menerima command `undi`
        // atau dipanggil langsung: `.undi ...` (command lama)
        const routed = direct.length ? routeSub(plugin, command, text) : { command, text }
        ctx.command = routed.command
        ctx.text = routed.text

        // WAJIB DAFTAR: semua fitur plugin hanya untuk user terdaftar (.daftar). Owner & akun bot lolos.
        // Command bebas daftar diatur di config.js -> global.bebasDaftar (default: daftar, unreg).
        if (wajibDaftarOn() && !ctx.isOwner && !m.fromMe && !isRegisterFree(plugin, command, routed.command)) {
            if (!(await isRegisteredUser(sock, m))) return promptRegister(sock, m, ctx, prefix || primaryPrefix() || '.')
        }

        if (plugin.owner && !ctx.isOwner) return reply(global.mess.owner)
        if (plugin.premium && !ctx.isPremium) return reply(global.mess.premium)
        // owner tidak dicek admin (lihat catatan di atas); user biasa wajib admin sungguhan
        if (plugin.admin && !ctx.isAdmin && !ctx.isOwner) return reply(global.mess.admin)
        if (plugin.group && !isGroup) return reply(global.mess.group)
        if (plugin.private && isGroup) return reply(global.mess.private)

        // limit dipotong sebelum fitur jalan (notif terpakai + sisa dikirim dulu); refundLimit dipanggil kalau error
        let refundLimit = null
        if (plugin.limit && !ctx.isPremium) {
            refundLimit = await cekLimit(sock, m, Number(plugin.limit) || 1, ctx)
            if (!refundLimit) return
        }

        try {
            recordCommand(ctx.command, sender, m.pushName)
            fiturLog(sock, m, { command: ctx.command, text: ctx.text, sender, isOwner: ctx.isOwner }).catch(() => null)
            // konteks pengirim dipakai fitur yang memakai token pribadi (GitHub/Vercel/VPS/panel)
            await credCtx.run({ sender, isOwner: ctx.isOwner }, () => plugin(m, ctx))
            // misi harian (.misi): hitung command yang berhasil dijalankan
            // (dilewati di Telegram: misi & badge adalah fitur RPG/user yang disembunyikan di sana)
            if (!isTelegram) {
                trackMisi(sock, sender, ctx.command, plugin).catch(() => null)
                // badge / achievement: hitung command, streak harian, buka badge baru
                trackBadge(sock, m, sender).catch(() => null)
            }
        } catch (e) {
            refundLimit?.()
            console.error(e)
            await reply(typeof e === 'string' ? e : `🍅 Terjadi error: ${e?.message || String(e)}`).catch(() => null)
        }
        break
    }
}
