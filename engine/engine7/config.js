// Jembatan config: plugin hasil port × - vanXone </> memakai bentuk config yang sama dengan × - vanXone </>,
// jadi cukup pakai ulang × - vanXone </>/config.js (identitas bot, APIkey proxy, isOwner/isPremium, dll).
import config, { isOwner, isPremium, isPartner, isBanned, isSelf, getOwnerName, getConfig } from '../engine3/config.js'
export default config
export { config, isOwner, isPremium, isPartner, isBanned, isSelf, getOwnerName, getConfig }
// nama lama yang dipakai beberapa fitur × - vanXone </> (sebelumnya tidak diekspor -> fitur gagal dimuat)
export const VANXONE_CORE_CONFIG = config
export const VANXONE_DEVELOPER = (config && config.bot && (config.bot.developer || config.bot.author)) || '× - vanXone </>'
