const pluginConfig = {
    name: "autovanxone",
    alias: [],
    category: "fun",
    description: "Auto respon jika ada yang menyebut × - vanXone </>",
    usage: ".autovanxone on/off",
    example: ".autovanxone on",
    cooldown: 3
}

// global agar tidak reset saat hot reload
if (!global.autoVanXone) global.autoVanXone = false

async function handler(m) {

    const text = (m.text || "").toLowerCase()
    const args = text.split(" ")[1]

    if (!args) {
        return m.reply(
`╭─〔 ❤️ × - vanXone </> AUTO RESPON 〕
│
│ 📌 Perintah:
│ • .autovanxone on
│ • .autovanxone off
│
│ × - vanXone </> akan otomatis
│ merespon jika namanya disebut.
│
╰────────────`
        )
    }

    if (args === "on") {
        global.autoVanXone = true

        return m.reply(
`╭─〔 ❤️ × - vanXone </> 〕
│
│ Ara ara~
│ Auto respon sekarang *AKTIF*
│
│ Panggil aku kapan saja
│ Darling~
│
╰────────────`
        )
    }

    if (args === "off") {
        global.autoVanXone = false

        return m.reply(
`╭─〔 × - vanXone </> 〕
│
│ Hmph!
│ Auto respon dimatikan.
│
│ Sampai jumpa Darling~
│
╰────────────`
        )
    }

}

async function before(m, { sock }) {

    if (!global.autoVanXone) return

    const text = (m.text || "").toLowerCase()

    const trigger = [

        "× - vanXone </>",
        "× - vanXone </>",
        "02",
        "× - vanXone </>",
        "zero2",
        "× - vanXone </> ai",
        "× - vanXone </> ai",
        "bot × - vanXone </>",
        "× - vanXone </> bot",
        "02 ai",
        "darling × - vanXone </>",
        "vanxoneoo",
        "vanXoneoo",
        "02 darling",
        "× - vanXone </> chan",
        "vanxone-chan"

    ]

    if (!trigger.some(v => text.includes(v))) return

    const name = m.pushName || "Darling"

    const respon = [

`╭─〔 ❤️ × - vanXone </> 〕
│
│ Ara ara~
│ ${name} memanggilku?
│
│ Ada yang bisa
│ × - vanXone </> bantu?
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Fufu~
│ Aku mendengar
│ namaku disebut.
│
│ Halo ${name}.
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Eh?
│ ${name} kangen aku ya?
│
│ Darling lucu~
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Ara ara~
│ Jangan panggil aku
│ sembarangan.
│
│ ...tapi kalau kamu
│ boleh ${name}.
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Hmph!
│ Siapa yang memanggil
│ × - vanXone </>?
│
│ Oh ternyata kamu~
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Darling ${name}~
│ Kamu memanggilku?
│
│ Aku datang ❤️
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Fufu~
│ Aku merasa
│ seseorang menyebutku.
│
│ Hai ${name}.
│
╰────────────`,

`╭─〔 × - vanXone </> 〕
│
│ Eh ${name}!
│ Kamu memanggil
│ × - vanXone </>?
│
│ Aku disini~
│
╰────────────`

]

    const random = respon[Math.floor(Math.random() * respon.length)]

    await sock.sendMessage(m.chat, { text: random }, { quoted: m })

}
export { pluginConfig as config, handler, before };