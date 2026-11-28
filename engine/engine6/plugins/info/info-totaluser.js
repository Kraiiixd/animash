module.exports = async function (__vanxone_imp, __vanxone_meta) {


let handler = async (m) => {
	let totalreg = Object.keys(global.db.data.users).length;
	let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length;
	let kon = `乂 *U S E R*
    
╭╾• *Current Database ${totalreg} User*
=
╰╾• *Currently Registered ${rtotalreg} User*`;
	await m.reply(kon);
};
handler.help = ['totaluser'];
handler.tags = ['info'];
handler.command = /^(pengguna|(jumlah)?database|totaluser)$/i;

const __vanxone_default = handler;;

;return { default: __vanxone_default };
}
