/**

* Kaguya Multi Device — WhatsApp & Tele Bot
* 
* Library      : whiskeysockets baileys
* Type         : Plugins | ESM Modules
* Creator      : YannRzy Tech
* Recode       : (Your Name)
* 
* Official Channels:
* • https://whatsapp.com/channel/0029VaoMGuLA89MbfGh62V16
* 
* Copyright © YannRzy Tech 2026
* All Rights Reserved.
  */
  
  
import fs from 'fs'
import path from 'path'
import https from 'https'
import zlib from 'zlib'
import { rbRun, rbRegister } from '../../lib/engine/plugins.js'
import { liveDoc, legacyJson } from '../../lib/db/database.js'

const LINE = '━━━━━━━━━━━━━━━━'
const HOME = 'https://gemini.google.com/'
const API = 'https://gemini.google.com/_/BardChatUi/data/assistant.lamda.BardFrontendService/StreamGenerate?bl=boq_assistant-bard-web-server_20260917.13_p0&f.sid=1147530711385426743&hl=en-US&_reqid=2011320&rt=c'

// sesi per user -> database/tools.json (users[jid].extra.gemini)
const { data: store, save } = liveDoc('gemini', {}, 'gemini.json')

// ID pesan jawaban Kaguya -> reply ke pesan itu dijawab tanpa command
// disimpan di database/tools.json (geminiIds)
const MAX_IDS = 500
const idsDoc = liveDoc('geminiIds', [])
let answerIds = null
const loadIds = () => answerIds ||= new Set([...(legacyJson('gemini-ids.json', []) || []), ...idsDoc.data])
const rememberAnswer = id => {
  if (!id) return
  const set = loadIds()
  set.add(id)
  while (set.size > MAX_IDS) set.delete(set.values().next().value)
  try { idsDoc.data.splice(0, idsDoc.data.length, ...set); idsDoc.save() } catch {}
}

const req = (url, { method = 'GET', headers = {}, body } = {}) => new Promise((resolve, reject) => {
  const r = https.request(url, {
    method,
    headers: { 'accept-encoding': 'gzip, deflate, br', ...headers },
    maxHeaderSize: 262144
  }, res => {
    const chunks = []
    res.on('data', c => chunks.push(c))
    res.on('end', () => {
      let buf = Buffer.concat(chunks)
      try {
        const enc = res.headers['content-encoding']
        if (enc === 'gzip') buf = zlib.gunzipSync(buf)
        else if (enc === 'br') buf = zlib.brotliDecompressSync(buf)
        else if (enc === 'deflate') buf = zlib.inflateSync(buf)
      } catch {}
      resolve({ status: res.statusCode, headers: res.headers, text: buf.toString('utf8') })
    })
  })
  r.on('error', reject)
  if (body) r.write(body)
  r.end()
})

const getCookie = async () => {
  const r = await req(HOME, { method: 'HEAD' })
  const c = r.headers['set-cookie']?.[0]?.split('; ')?.[0]
  if (!c) throw Error('gagal mendapatkan kuki')
  return c
}

const parseReply = text => {
  let last = null
  for (const line of text.trim().split('\n')) {
    try {
      const o = JSON.parse(line)
      if (typeof o?.[0]?.[2] !== 'string') continue
      const a = JSON.parse(o[0][2])
      if (a?.[4]?.[0]?.[1]?.[0]) last = a
    } catch {}
  }
  if (!last) throw Error('format respons tidak dikenali')
  return last
}

const askGemini = async (prompt, prev = '') => {
  let resumeArray = []
  let cookie
  try {
    if (!prev) throw 0
    ;({ resumeArray, cookie } = JSON.parse(atob(prev)))
  } catch {
    cookie = await getCookie()
  }

  const body = new URLSearchParams({
    'f.req': JSON.stringify([null, JSON.stringify([[prompt], ['en-US'], resumeArray])])
  }).toString()

  const res = await req(API, {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
      'content-length': Buffer.byteLength(body),
      cookie
    },
    body
  })
  if (res.status !== 200) throw Error(`HTTP ${res.status}`)

  const a = parseReply(res.text)
  return {
    response: a[4][0][1][0],
    session: btoa(JSON.stringify({ cookie, resumeArray: [a[1][0], a[1][1], a[4][0][0]] }))
  }
}

const fmt = t => String(t)
  .replace(/https?:\/\/(?:[\w-]+\.)?googleusercontent\.com\/\S*/gi, '')
  .replace(/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/gm, LINE)
  .replace(/^#{1,6}\s*(.+)$/gm, (_, h) => `*${h.replace(/\*/g, '').trim()}*`)
  .replace(/^( {4,}|\t+)[*-]\s+/gm, '    ◦ ')
  .replace(/^\s{0,3}[*-]\s+/gm, '• ')
  .replace(/\*\*(.+?)\*\*/g, '*$1*')
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1 ($2)')
  .replace(/[ \t]+$/gm, '')
  .replace(/\n{3,}/g, '\n\n')
  .trim()

const validSession = s => {
  try {
    const o = JSON.parse(atob(s))
    return typeof o.cookie === 'string' && Array.isArray(o.resumeArray)
  } catch {
    return false
  }
}

const MENU = `GEMINI
${LINE}
- kaguya <pertanyaan>
- kaguya -e [nama]  export sesi
- kaguya -r  import sesi (reply file)
- kaguya reset  hapus sesi
- reply jawaban Kaguya  lanjut ngobrol tanpa command`

const feature = async () => {
  let handler = async (m, { sock, text, replyMode }) => {
    const raw = (text || '').trim()
    const [first = '', ...rest] = raw.split(/\s+/)
    // balasan lanjutan (reply jawaban Kaguya) selalu dianggap pesan biasa, bukan flag reset / -e / -r
    const flag = replyMode ? '' : first.toLowerCase()
    const user = m.sender
    const chat = m.chat

    if (flag === 'reset') {
      const had = !!store[user]
      delete store[user]
      save()
      return m.reply(had ? `SESI DIHAPUS\n${LINE}\nPercakapan baru dimulai.` : 'Tidak ada sesi aktif.')
    }

    if (flag === '-e') {
      if (!store[user]) return m.reply('❌ Belum ada sesi. Tanya dulu: g <pertanyaan>')
      const name = rest.join('-').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || `gemini-${Date.now()}`
      const file = await sock.sendMessage(chat, {
        document: Buffer.from(JSON.stringify({ type: 'gemini-session', name, session: store[user] })),
        mimetype: 'application/json',
        fileName: `${name}.gemini.json`
      }, { quoted: m })
      return sock.sendMessage(chat, {
        text: `SESI DI-EXPORT\n${LINE}\nNama : ${name}\nImport: reply file di atas dengan "g -r"`
      }, { quoted: file })
    }

    if (flag === '-r') {
      if (!m.quoted) return m.reply('❌ Reply file export dengan: g -r')
      let obj
      try {
        obj = JSON.parse((await m.quoted.download()).toString('utf8'))
      } catch (e) {
        return m.reply(`❌ File tidak bisa dibaca: ${e.message}`)
      }
      if (obj?.type !== 'gemini-session' || !validSession(obj.session)) return m.reply('❌ File export tidak valid')
      store[user] = obj.session
      save()
      return m.reply(`SESI DI-IMPORT\n${LINE}\nNama : ${obj.name || '-'}\nLanjutkan dengan: g <pertanyaan>`)
    }

    const prompt = raw || m.quoted?.text || ''
    if (!prompt) return m.reply(MENU)

    try {
      const { response, session } = await askGemini(prompt, store[user])
      store[user] = session
      save()
      const sent = await sock.sendMessage(chat, { text: fmt(response) }, { quoted: m })
      rememberAnswer(sent?.key?.id)
    } catch (e) {
      await m.reply(`❌ Gagal: ${e.message}\nCoba lagi, atau "g reset" jika terus error.`)
    }
  }

  handler.command = ['g']
  handler.owner = false
  handler.premium = false
  handler.group = false
  handler.private = false
  handler.admin = false
  handler.botadmin = false
  handler.noJadiBot = false
  return handler
}

rbRegister('ai/gemini-kaguya', feature)

let handler = async (m, ctx) => {
  // .kaguya <pesan>
  if (ctx.command) return rbRun('ai/gemini-kaguya', m, ctx)

  // pesan biasa: hanya dijawab kalau reply ke jawaban Kaguya (ID-nya tersimpan)
  const q = m.quoted
  const body = String(ctx.body || m.body || '').trim()
  if (!body || !q?.id || !loadIds().has(q.id)) return false

  await rbRun('ai/gemini-kaguya', m, { ...ctx, text: body, replyMode: true })
  return true
}

handler.command = ['kaguya']
handler.tags = ['ai']
handler.customPrefix = /^[\s\S]+$/

export default handler