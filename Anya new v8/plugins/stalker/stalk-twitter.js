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

	if (!text) return doReply(`🔍 *Format:* ${usedPrefix + command} <username>\n*Contoh:* ${usedPrefix + command} elonmusk`);

	try {
		if (typeof global.react === 'function') await global.react(client, m, 'loading');
		const url = global.API('kyzz', '/api/stalker/twitter', { username: text.replace(/^@/, '').trim() }, 'apikey');
		const { data } = await axios.get(url, { timeout: 15000 });
		if (!data?.status || !data?.result) return doReply(`❌ Akun Twitter/X "${text}" tidak ditemukan.`);

		const p = data.result.profile || data.result;
		let cap = `🐦 *TWITTER / X STALKER*\n\n`;
		cap += `• *Nama:* ${p.name || '-'}\n`;
		cap += `• *Handle:* @${p.handle || text}\n`;
		cap += `• *Bio:* ${p.bio || '-'}\n`;
		cap += `• *Lokasi:* ${p.location || '-'}\n`;
		cap += `• *Followers:* ${p.followers ?? '-'}\n`;
		cap += `• *Following:* ${p.following ?? '-'}\n`;
		cap += `• *Verified:* ${p.isVerified ? 'Ya ✔️' : 'Tidak'}\n`;

		if (p.avatar) {
			await client.sendMessage(m.chat, { image: { url: p.avatar }, caption: cap.trim() }, { quoted: m });
		} else {
			await doReply(cap.trim());
		}
		if (typeof global.react === 'function') await global.react(client, m, 'success');
	} catch (e) {
		console.error('[STALK-TWITTER]', e.response?.data || e);
		if (typeof global.react === 'function') await global.react(client, m, 'error');
		doReply(`❌ Gagal stalk Twitter: ${e.response?.data?.error || e.message}`);
	}
};

handler.help = ['stalktwitter <username>'];
handler.tags = ['stalker'];
handler.command = /^(stalktwitter|twitterstalk|xstalk)$/i;
handler.limit = true;
handler.register = true;
export default handler;
