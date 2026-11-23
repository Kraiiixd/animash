/**
 * Creator : Kyuu 
 * Ch : https://whatsapp.com/channel/0029VbDO8tI2phHLTSN2ed0U
 * 
 * note : don't claim this code
 */

import axios from 'axios';

let handler = async (m, { conn, sock, text, usedPrefix, command, reply }) => {
	const client = conn || sock;
	const doReply = typeof reply === 'function' ? reply : typeof m.reply === 'function' ? m.reply.bind(m) : (txt) => client.sendMessage(m.chat, { text: txt }, { quoted: m });

	if (!text) return doReply(`🔍 *Format:* ${usedPrefix + command} <username>\n*Contoh:* ${usedPrefix + command} torvalds`);

	try {
		if (typeof global.react === 'function') await global.react(client, m, 'loading');
		const url = global.API('kyzz', '/api/stalker/github', { username: text.trim() }, 'apikey');
		const { data } = await axios.get(url, { timeout: 15000 });
		if (!data?.status || !data?.result) return doReply(`❌ User GitHub "${text}" tidak ditemukan.`);

		const r = data.result;
		let cap = `🐙 *GITHUB STALKER*\n\n`;
		cap += `• *Nama:* ${r.name || '-'}\n`;
		cap += `• *Username:* ${data.username || text}\n`;
		cap += `• *Bio:* ${r.bio || '-'}\n`;
		cap += `• *Perusahaan:* ${r.company || '-'}\n`;
		cap += `• *Lokasi:* ${r.location || '-'}\n`;
		cap += `• *Blog:* ${r.blog || '-'}\n`;
		cap += `• *Twitter:* ${r.twitter || '-'}\n`;
		cap += `• *Publik Repo:* ${r.public_repos ?? '-'}\n`;
		cap += `• *Followers:* ${r.followers ?? '-'}\n`;
		cap += `• *Following:* ${r.following ?? '-'}\n`;
		cap += `• *Bergabung:* ${r.created_at || '-'}\n`;

		if (r.avatar) {
			await client.sendMessage(m.chat, { image: { url: r.avatar }, caption: cap.trim() }, { quoted: m });
		} else {
			await doReply(cap.trim());
		}
		if (typeof global.react === 'function') await global.react(client, m, 'success');
	} catch (e) {
		console.error('[STALK-GITHUB]', e.response?.data || e);
		if (typeof global.react === 'function') await global.react(client, m, 'error');
		doReply(`❌ Gagal stalk GitHub: ${e.response?.data?.error || e.message}`);
	}
};

handler.help = ['stalkgithub <username>'];
handler.tags = ['stalker'];
handler.command = /^(stalkgithub|githubstalk|ghstalk)$/i;
handler.limit = true;
handler.register = true;
export default handler;
