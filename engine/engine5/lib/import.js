// Shim × - vanXone </>: buttons-send.js milik × - vanXone </> meng-import '../import.js' (import global × - vanXone </> yang berat).
// Di × - vanXone </> cukup menyediakan global yang dipakai helper pengirim.
const polls = {}
if (typeof global.getPollCommands !== 'function') global.getPollCommands = () => polls
export {}
