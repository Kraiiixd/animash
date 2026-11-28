// Jembatan ke lib/privrelay.js (modul relay privat vanXone)
import { createRequire } from 'node:module'
const m = createRequire(import.meta.url)('../../../../lib/privrelay.js')
export const sendBatchPrivateRelay = m.sendBatchPrivateRelay
export const sendBatchPrivateRelayUnified = m.sendBatchPrivateRelayUnified
