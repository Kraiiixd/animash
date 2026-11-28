import config from '../../config.js'

const pluginConfig = {
    name: 'tqto2',
    alias: ['thanksto2', 'credits2', 'kredit2'],
    category: 'main',
    description: 'Menampilkan daftar kontributor bot',
    usage: '.tqto2',
    example: '.tqto2',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 0,
    isEnabled: true
}

async function handler(m, { sock }) {
    const credits = [
        { name: '× - vanXone </>', role: 'Developer', icon: '👨‍💻' }
    ]

    await m.reply(`🍟 *Berikut ini adalah orang-orang yang berkontribusi di bot ${config.bot?.name || '× - vanXone </>'}*

${credits.map((c, i) => `*${i + 1}*. *${c.name}* [ ${c.icon} ${c.role} ]`).join('\n')}`)
}

export { pluginConfig as config, handler }