import { renderCekCanvas, getAvatarBuffer } from '../../lib/canvas-fun.js';

let handler = async (m, { conn, sock }) => {
	const client = conn || sock;
	if (typeof global.react === 'function') await global.react(client, m, 'loading');

	const who = m.mentionedJid?.[0] || m.quoted?.sender || m.sender;
	const avatarBuffer = await getAvatarBuffer(client, who);

	const score = Math.floor(Math.random() * 101);
	let verdict = '';

	if (score < 20) verdict = 'Normal sejati, sukanya cowok tulen! 💖';
	else if (score < 40) verdict = 'Cuma sebatas bestie peluk-pelukan wajar kok~ 🌸';
	else if (score < 60) verdict = 'Agak salfok kalo liat cewek bening lewat! 🙈';
	else if (score < 80) verdict = 'Curiga nih, lebih nyaman sama cewek daripada cowok! 👀';
	else verdict = 'LESBI LEVEL MAKSIMAL, AURA YURI TERLALU PEKAT! 🌺✨';

	const canvasBuffer = await renderCekCanvas({
		title: '👭 CEK TINGKAT LESBI 👭',
		name: `@${who.split('@')[0]}`,
		score: `${score}%`,
		ratingText: verdict,
		avatarBuffer,
		emoji: '💅'
	});

	await client.sendMessage(
		m.chat,
		{
			image: canvasBuffer,
			caption: `👭 CEK TINGKAT LESBI 👭\n\n👤 *Target:* @${who.split('@')[0]}\n📊 *Hasil:* *${score}%*\n\n💬 *Penilaian:* _${verdict}_`,
			mentions: [who]
		},
		{ quoted: m }
	);

	if (typeof global.react === 'function') await global.react(client, m, 'success');
};

handler.help = ['ceklesbi'];
handler.tags = ['fun'];
handler.command = /^(ceklesbi)$/i;
handler.limit = true;
handler.register = true;

export default handler;
