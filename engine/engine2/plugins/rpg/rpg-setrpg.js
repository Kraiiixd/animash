let handler = async (m,{conn,args})=>{

let user = global.db.data.users[m.sender]

let type = (args[0]||'').toLowerCase()

if(type !== '× - vanXone </>')
return conn.reply(m.chat,'Gunakan:\n.setrpg × - vanXone </>',m)

if(user.vanxone)
return conn.reply(m.chat,'Kamu sudah menjadi Adventurer × - vanXone </>',m)

user.vanxone = true

conn.reply(m.chat,`
🌸 *× - vanXone </> RPG* ❀

Selamat datang Adventurer!

Sekarang kamu bisa berburu monster dengan:
.huntanya
`,m)

}

handler.help = ['setrpg']
handler.tags = ['rpg']
handler.command = /^(setrpg)$/i
handler.group = true

export default handler