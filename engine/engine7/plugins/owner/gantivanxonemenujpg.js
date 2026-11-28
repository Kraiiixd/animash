import fs from 'fs';
import path from 'path';
const pluginConfig = {
    name: 'ganti-vanxone-menu.jpg',
    alias: ['ganvanxonemenu', 'setvanxonemenu'],
    category: 'owner',
    description: 'Ganti gambar × - vanXone </>.jpg (thumbnail menu)',
    usage: '.ganti-vanxone-menu.jpg (reply/kirim gambar)',
    example: '.ganti-vanxone-menu.jpg',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 0,
    isEnabled: true
}

async function handler(m, { sock }) {
    const isImage = m.isImage || (m.quoted && m.quoted.type === 'imageMessage')
    
    if (!isImage) {
        return m.reply(`🖼️ *ɢᴀɴᴛɪ × - vanXone </>.jpg*\n\n> Kirim/reply gambar untuk mengganti\n> File: assets/images/vanxone.jpg`)
    }
    
    try {
        let buffer
        if (m.quoted && m.quoted.isMedia) {
            buffer = await m.quoted.download()
        } else if (m.isMedia) {
            buffer = await m.download()
        }
        
        if (!buffer) {
            return m.reply(`❌ Gagal mendownload gambar`)
        }
        
        const targetPath = path.join(process.cwd(), 'assets', 'images', '× - vanXone </>.jpg')
        
        const dir = path.dirname(targetPath)
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true })
        }
        
        fs.writeFileSync(targetPath, buffer)
        
        m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar × - vanXone </>.jpg telah diganti\n> Restart bot untuk melihat perubahan`)
        
    } catch (error) {
        m.reply(`❌ *ᴇʀʀᴏʀ*\n\n> ${error.message}`)
    }
}

export { pluginConfig as config, handler };
