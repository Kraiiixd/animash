// =====================================================================
//  lib/theme.js — TEMA tampilan bot (tersimpan, ganti lewat chat tanpa restart: .tema)
//
//   rich   : tema warna kartu HTML (aurora, sunset, ocean, ...)
//   unify  : true = semua kartu rich pakai warna tema (false = warna per kategori seperti biasa)
//
//  Pilihan tersimpan di database/uitheme.json (menang atas settings.js: global.uiTheme / global.uiFrame).
// =====================================================================
'use strict'

const { createStore } = require('./store')

const store = createStore('uitheme', { rich: '', unify: null })

// accent = [warna1, warna2] (gradien utama) • glow = warna cahaya latar • deep = warna dasar kartu
// css (opsional) = gaya tambahan khusus tema, disisipkan setelah CSS bawaan kartu • unify:true = semua kartu pakai warna tema ini
const RICH = {
  aurora: { name: 'Aurora', emoji: '🌌', accent: ['#7c5cff', '#00d4ff'], glow: ['#7c5cff', '#00d4ff', '#ff5ecb'], deep: '#0d0a16' },
  sunset: { name: 'Sunset', emoji: '🌇', accent: ['#ff7a45', '#ff3d81'], glow: ['#ff7a45', '#ff3d81', '#ffd200'], deep: '#160a0e' },
  ocean: { name: 'Ocean', emoji: '🌊', accent: ['#00c6ff', '#0072ff'], glow: ['#00c6ff', '#0072ff', '#2dd4bf'], deep: '#06101a' },
  emerald: { name: 'Emerald', emoji: '🍀', accent: ['#22c55e', '#2dd4bf'], glow: ['#22c55e', '#2dd4bf', '#a3e635'], deep: '#06130e' },
  sakura: { name: 'Sakura', emoji: '🌸', accent: ['#ff8fb8', '#c084fc'], glow: ['#ff8fb8', '#c084fc', '#fda4af'], deep: '#160b14' },
  gold: { name: 'Royal Gold', emoji: '👑', accent: ['#f7b733', '#fc4a1a'], glow: ['#f7b733', '#fc4a1a', '#ffe27a'], deep: '#150f06' },
  ruby: { name: 'Ruby', emoji: '💎', accent: ['#ff416c', '#ff4b2b'], glow: ['#ff416c', '#ff4b2b', '#a855f7'], deep: '#16080b' },
  mono: { name: 'Mono Neon', emoji: '🖤', accent: ['#e5e7eb', '#9ca3af'], glow: ['#e5e7eb', '#6b7280', '#38bdf8'], deep: '#0a0a0c' },
  // ---- TEMA UTAMA: dark elegan (midnight neon: ungu-cyan di atas hitam kebiruan) ----
  obsidian: {
    name: 'Obsidian (Midnight Neon)', emoji: '🌑', accent: ['#7c5cff', '#22d3ee'], glow: ['#7c5cff', '#22d3ee', '#312e81'], deep: '#07080f', unify: true,
    css: `
:root{--muted:#9aa4c7;--ink:#eef2ff;--line:rgba(124,92,255,.3);--g3:#312e81}
.card{background:#07080f;box-shadow:0 0 0 1px rgba(124,92,255,.5),0 0 32px rgba(80,70,255,.28),0 26px 56px rgba(0,0,0,.85)}
.card::after{box-shadow:inset 0 1px 0 rgba(160,180,255,.18),inset 0 -50px 70px rgba(49,46,129,.28)}
.veil{background:radial-gradient(120% 60% at 50% 0%,rgba(76,60,200,.38),rgba(0,0,0,0) 62%),linear-gradient(180deg,rgba(10,10,24,.5) 0%,rgba(6,7,15,.93) 42%,#04050b 100%)}
.grid{opacity:.55;background-image:linear-gradient(rgba(124,92,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,.05) 1px,transparent 1px);background-size:26px 26px;-webkit-mask-image:none;mask-image:none}
.grain{opacity:.7;background-image:radial-gradient(rgba(140,160,255,.12) 1px,transparent 1.4px);background-size:15px 15px}
.o1{background:#5b3df5;opacity:.45;width:240px;height:240px}
.o2{background:#0e7490;opacity:.4;width:300px;height:200px;left:-60px;bottom:-60px}
.o3{background:#c026d3;opacity:.16;width:110px;height:110px}
.topline{height:4px;background:linear-gradient(90deg,#1e1b4b,#7c5cff,#22d3ee,#7c5cff,#1e1b4b);background-size:300% 100%;animation:slide 4s linear infinite;box-shadow:0 0 14px rgba(124,92,255,.7)}
.sp{background:#67e8f9;box-shadow:0 0 8px 2px rgba(34,211,238,.7)}
.ico{background:linear-gradient(145deg,#1e1b4b,#5b3df5 60%,#22d3ee);box-shadow:0 0 22px rgba(124,92,255,.55),0 10px 22px rgba(0,0,0,.7)}
.ico::before{border-color:rgba(160,180,255,.45);box-shadow:0 0 28px rgba(124,92,255,.7)}
.ico .fi{color:#f5f3ff}
.eyebrow{color:#8f9bd1;letter-spacing:.22em}
.title{font-weight:800;letter-spacing:.04em;color:#f5f7ff;text-shadow:0 0 14px rgba(124,92,255,.85),0 2px 0 #14123a}
.badge{background:rgba(91,61,245,.26);border:1px solid rgba(160,140,255,.5);color:#e8e6ff}
.badge::before{background:#22d3ee;box-shadow:0 0 10px #22d3ee}
.h{color:#dbe2ff;letter-spacing:.18em}
.h::before{background:linear-gradient(180deg,#22d3ee,#5b3df5);box-shadow:0 0 10px #5b3df5}
.h::after{background:linear-gradient(90deg,rgba(124,92,255,.55),transparent)}
.panel,.tile,.sec,.hero,.reel{background:linear-gradient(160deg,rgba(30,27,75,.62),rgba(9,10,22,.86));border:1px solid rgba(124,92,255,.3);box-shadow:inset 0 1px 0 rgba(170,190,255,.1),0 4px 14px rgba(0,0,0,.5)}
.tile::before{background:linear-gradient(90deg,#22d3ee,transparent)}
.row{border-bottom-color:rgba(124,92,255,.18)}
.k{color:var(--muted)}
.v{color:#f5f7ff}
.v.pos{color:#6ee7b7}.v.neg{color:#fca5a5}
.h-gold,.h-sky,.h-vio,.h-rose,.h-mint,.h-amber,.h-cyan,.h-pink,.h-slate{--h:#8b9dff;--hb:rgba(91,61,245,.3)}
.ki{background:rgba(91,61,245,.3);box-shadow:inset 0 0 0 1px rgba(160,140,255,.24)}
.ki .fi{color:#93c5fd}
.kd{background:#22d3ee;box-shadow:0 0 9px #22d3ee}
.p{color:#e6e9fb}.p b,.v b,.li b{color:#fff}
.p i,.li i{color:#b6bfe6}
.mn,.lk{color:#67e8f9}
.callout{background:linear-gradient(90deg,rgba(91,61,245,.3),rgba(10,11,26,.65));border-color:rgba(124,92,255,.35);border-left-color:#22d3ee;color:#eef0ff}
.note{border-left-color:rgba(34,211,238,.55);color:#a9b3da}
.li{background:rgba(49,46,129,.3);border:1px solid rgba(124,92,255,.2)}
.li .dot{background:#22d3ee;box-shadow:0 0 9px #22d3ee}
.li .n{background:linear-gradient(135deg,#4338ca,#1e1b4b);color:#e8e6ff}
.code{background:rgba(0,0,0,.6);border-color:rgba(124,92,255,.35);border-left-color:#22d3ee;color:#dbe4ff}
code{background:rgba(91,61,245,.3);color:#e8e6ff}
.cmd{background:linear-gradient(90deg,rgba(30,27,75,.8),rgba(8,9,20,.8));border-color:rgba(124,92,255,.38);color:#eef2ff}
.cmd .fi{color:#67e8f9}
.chip{background:rgba(67,56,202,.32);border-color:rgba(140,120,255,.4);color:#ecebff}
.chip .fi{color:#67e8f9}
.tr{background:rgba(255,255,255,.1)}
.fl{background:linear-gradient(90deg,#5b3df5,#22d3ee,#a78bfa);box-shadow:0 0 12px rgba(34,211,238,.6)}
.tone{background:linear-gradient(90deg,var(--tb),rgba(10,11,26,.72));border-color:rgba(124,92,255,.3)}
.meta{background:rgba(0,0,0,.5);border-color:rgba(124,92,255,.28)}
.mi{background:rgba(49,46,129,.26)}
.foot{color:#8791c4;letter-spacing:.1em}
.foot::before{background:linear-gradient(90deg,transparent,rgba(124,92,255,.6),transparent)}
.pgb{background:rgba(67,56,202,.36);border-color:rgba(140,120,255,.4)}
.sr{background:rgba(0,0,0,.6);border-color:rgba(124,92,255,.4)}
.tabs{background:rgba(0,0,0,.6);border-color:rgba(124,92,255,.38)}
.tab.on,.bigbtn,.lvp,.hl{color:#fff;background:linear-gradient(135deg,#5b3df5,#0891b2)}
.ce,.sech .e{background:linear-gradient(145deg,#1e1b4b,#4338ca)}
.hb,.cathead,.catrow{background:linear-gradient(135deg,rgba(49,46,129,.6),rgba(9,10,22,.82));border-color:rgba(124,92,255,.36)}
.ring::before{background:#0a0b1a}
`
  },
  // ---- tema gelap & seram (kripta berdarah) ----
  angker: {
    name: 'Angker (Kripta)', emoji: '💀', accent: ['#d10a22', '#ff5a1f'], glow: ['#d10a22', '#ff5a1f', '#4a0010'], deep: '#050102', unify: true,
    css: `
:root{--muted:#c4a29c;--ink:#fff1ee;--line:rgba(200,25,40,.32);--g3:#7a0014}
.card{background:#050102;box-shadow:0 0 0 1px rgba(190,18,34,.6),0 0 34px rgba(170,0,18,.4),0 26px 56px rgba(0,0,0,.9)}
.card::after{box-shadow:inset 0 0 0 1px rgba(255,70,70,.14),inset 0 -60px 70px rgba(130,0,12,.22)}
.veil{background:radial-gradient(120% 60% at 50% 0%,rgba(110,0,10,.5),rgba(0,0,0,0) 62%),linear-gradient(180deg,rgba(18,2,4,.5) 0%,rgba(7,1,2,.93) 42%,#030001 100%)}
.grid{opacity:.7;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.028) 0 1px,transparent 1px 3px);-webkit-mask-image:none;mask-image:none}
.grain{opacity:.8;background-image:radial-gradient(rgba(255,70,60,.1) 1px,transparent 1.4px);background-size:13px 13px}
.grain::after{content:'';position:absolute;right:52px;top:74px;width:9px;height:4px;border-radius:50%;background:#ff3030;box-shadow:0 0 9px 2px #f00,24px 0 0 0 #ff3030,24px 0 9px 2px #f00;animation:blink 6.5s infinite}
.grain::before{content:'';position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(0deg,rgba(150,0,14,.38),rgba(0,0,0,0));animation:breathe 4.5s ease-in-out infinite alternate}
.o1{background:#9a0012;opacity:.6;width:240px;height:240px}
.o2{background:#40000a;opacity:.75;width:300px;height:200px;left:-60px;bottom:-60px}
.o3{background:#ff3b1f;opacity:.12;width:110px;height:110px}
.content{padding-top:30px}.topline{z-index:1;height:5px;background:linear-gradient(90deg,#2a0005,#d10a22,#ff5a1f,#d10a22,#2a0005);background-size:300% 100%;animation:slide 3.8s linear infinite;box-shadow:0 0 18px rgba(255,30,40,.85)}
.topline::after{content:'';position:absolute;left:0;right:0;top:4px;height:30px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='38'%3E%3Cpath fill='%23a3001a' d='M0 0h96v6c-5 0-7 3-8 8-1 10 0 17-5 17s-5-9-5-17c0-5-2-8-7-8-6 0-8 4-9 9-1 8 1 12-4 12s-4-7-4-12c0-6-3-9-8-9s-7 3-8 8c-1 6-1 8-4 8s-4-3-4-8c0-5-2-8-7-8-4 0-6 2-7 6-1 5 0 10-4 10s-4-6-4-10c0-4-1-6-5-6z'/%3E%3C/svg%3E");background-repeat:repeat-x;background-size:96px 38px;opacity:.9;filter:drop-shadow(0 2px 3px rgba(0,0,0,.7))}
.sp{background:#ff7a3a;box-shadow:0 0 9px 2px rgba(255,50,20,.9);animation:ember 4.6s ease-in infinite}
.s1{top:94%}.s2{top:98%}.s3{top:90%}.s4{top:96%}.s5{top:92%}
.ico{background:linear-gradient(145deg,#2b0007,#a30018 60%,#e0301a);box-shadow:0 0 24px rgba(255,20,40,.6),0 10px 22px rgba(0,0,0,.7)}
.ico::before{border-color:rgba(255,70,70,.5);box-shadow:0 0 30px rgba(220,0,25,.8)}
.ico .fi{color:#ffe9e4}
.eyebrow{color:#cf8f88;letter-spacing:.24em}
.title{font-family:Georgia,'Times New Roman',serif;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#fff3ef;text-shadow:0 0 12px #ff1a2e,0 0 2px #ff1a2e,0 2px 0 #3a0006}
.badge{background:rgba(190,10,30,.28);border:1px solid rgba(255,70,80,.55);color:#ffe3de}
.badge::before{background:#ff2a3c;box-shadow:0 0 10px #ff0020}
.h{color:#ffd6d0;font-family:Georgia,serif;letter-spacing:.2em}
.h::before{background:linear-gradient(180deg,#ff2a3c,#7a0014);box-shadow:0 0 10px #d10a22}
.h::after{background:linear-gradient(90deg,rgba(255,60,70,.55),transparent)}
.panel,.tile,.sec,.hero,.reel{background:linear-gradient(160deg,rgba(78,6,12,.62),rgba(16,2,4,.82));border:1px solid rgba(200,25,40,.34);box-shadow:inset 0 1px 0 rgba(255,90,90,.12),0 4px 14px rgba(0,0,0,.45)}
.tile::before{background:linear-gradient(90deg,#ff2a3c,transparent)}
.row{border-bottom-color:rgba(200,30,40,.2)}
.k{color:var(--muted)}
.v{color:#fff6f3}
.v.pos{color:#7dffb0}.v.neg{color:#ff7a86}
.h-gold,.h-sky,.h-vio,.h-rose,.h-mint,.h-amber,.h-cyan,.h-pink,.h-slate{--h:#ff4d5e;--hb:rgba(190,10,30,.3)}
.ki{background:rgba(170,8,26,.34);box-shadow:inset 0 0 0 1px rgba(255,70,80,.22)}
.ki .fi{color:#ff6b78}
.kd{background:#ff2a3c;box-shadow:0 0 9px #ff0020}
.p{color:#f6e6e2}.p b,.v b,.li b{color:#fff}
.p i,.li i{color:#dcb9b3}
.mn,.lk{color:#ff9a8a}
.callout{background:linear-gradient(90deg,rgba(170,8,26,.34),rgba(20,2,4,.6));border-color:rgba(200,30,45,.35);border-left-color:#ff2a3c;color:#ffeae6}
.note{border-left-color:rgba(255,60,70,.55);color:#c9a7a1}
.li{background:rgba(120,6,18,.26);border:1px solid rgba(190,25,40,.18)}
.li .dot{background:#ff2a3c;box-shadow:0 0 9px #ff0020}
.li .n{background:linear-gradient(135deg,#8c0016,#2a0006);color:#ffe3de}
.code{background:rgba(0,0,0,.6);border-color:rgba(200,25,40,.35);border-left-color:#ff2a3c;color:#ffd9d3}
code{background:rgba(190,15,30,.3);color:#ffe3de}
.cmd{background:linear-gradient(90deg,rgba(60,4,10,.75),rgba(12,1,3,.75));border-color:rgba(200,25,40,.38);color:#fff1ee}
.cmd .fi{color:#ff4d5e}
.chip{background:rgba(150,8,24,.32);border-color:rgba(230,50,65,.4);color:#ffe9e5}
.chip .fi{color:#ff5a68}
.tr{background:rgba(255,255,255,.1)}
.fl{background:linear-gradient(90deg,#8c0016,#ff2a3c,#ff7a3a);box-shadow:0 0 12px rgba(255,30,40,.8)}
.tone{background:linear-gradient(90deg,var(--tb),rgba(20,2,4,.7));border-color:rgba(200,30,45,.3)}
.meta{background:rgba(0,0,0,.5);border-color:rgba(200,25,40,.28)}
.mi{background:rgba(120,6,18,.22)}
.foot{color:#b58880;letter-spacing:.1em}
.foot::before{background:linear-gradient(90deg,transparent,rgba(255,60,70,.55),transparent)}
.pgb{background:rgba(150,8,24,.38);border-color:rgba(230,50,65,.4)}
.sr{background:rgba(0,0,0,.6);border-color:rgba(200,25,40,.4)}
.tabs{background:rgba(0,0,0,.6);border-color:rgba(200,25,40,.38)}
.tab.on,.bigbtn,.lvp,.hl{color:#fff1ee;background:linear-gradient(135deg,#a3001a,#e0301a)}
.ce,.sech .e{background:linear-gradient(145deg,#3a0008,#b0001c)}
.hb,.cathead,.catrow{background:linear-gradient(135deg,rgba(100,6,14,.6),rgba(14,2,4,.8));border-color:rgba(200,25,40,.36)}
.ring::before{background:#12030a}
@keyframes ember{0%{opacity:0;transform:translate(0,6px) scale(.5)}18%{opacity:.95}100%{opacity:0;transform:translate(10px,-130px) scale(.15)}}
@keyframes blink{0%,44%,48%,100%{opacity:1}46%{opacity:0}70%{opacity:.25}72%{opacity:1}}
@keyframes breathe{from{opacity:.55}to{opacity:1}}
`
  },
  // ---- tema gelap bergaya neraka ----
  neraka: {
    name: 'Neraka (Hellfire)', emoji: '🔥', accent: ['#ff2a12', '#ff9100'], glow: ['#ff2a12', '#ff9100', '#7a0010'], deep: '#080102', unify: true,
    css: ':root{--muted:#c9a39b}.card{box-shadow:0 0 0 1px rgba(255,60,25,.38),0 0 36px rgba(255,35,10,.3),0 26px 56px rgba(0,0,0,.75)}.card::after{box-shadow:inset 0 1px 0 rgba(255,140,90,.28),inset 0 -40px 60px rgba(255,40,10,.1),inset 0 0 50px rgba(120,0,0,.2)}.veil{background:linear-gradient(180deg,rgba(34,3,3,.5) 0%,rgba(16,1,2,.86) 38%,rgba(6,0,1,.98) 100%)}.grid{background-image:repeating-linear-gradient(115deg,rgba(255,70,25,.06) 0 1px,transparent 1px 23px),repeating-linear-gradient(25deg,rgba(255,70,25,.035) 0 1px,transparent 1px 37px)}.grain{background-image:radial-gradient(rgba(255,120,40,.1) 1px,transparent 1.3px)}.o1{background:#ff2a12;opacity:.5}.o2{width:320px;height:180px;left:-50px;bottom:-96px;background:radial-gradient(ellipse at 50% 100%,#ff6a00,#ff2a12 55%,transparent 72%);opacity:.62;animation:flare 3.4s ease-in-out infinite alternate}.o3{background:#7a0010;opacity:.3}.topline{height:4px;background:linear-gradient(90deg,#3b0006,#ff2a12,#ffb000,#ff2a12,#3b0006);background-size:300% 100%;animation:slide 3.6s linear infinite;box-shadow:0 0 16px rgba(255,60,20,.8)}.sp{background:#ffb066;box-shadow:0 0 9px 2px rgba(255,90,20,.85);animation:ember 4.4s ease-in infinite}.s1{top:92%}.s2{top:96%}.s3{top:88%}.s4{top:94%}.s5{top:90%}.ico{background:linear-gradient(135deg,#6b0010,#ff2a12 55%,#ff9100);box-shadow:0 0 24px rgba(255,40,10,.6),0 10px 22px rgba(0,0,0,.55)}.ico::before{border-color:rgba(255,100,50,.45);box-shadow:0 0 30px rgba(255,40,10,.7)}.title{background:linear-gradient(90deg,#fff 20%,#ffb9a0);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 9px rgba(255,45,10,.6))}.eyebrow{letter-spacing:.22em;color:#d9958a}.badge{background:rgba(255,40,10,.16);border-color:rgba(255,90,50,.45);color:#ffd9cc}.foot{color:#b57a70}@keyframes ember{0%{opacity:0;transform:translate(0,8px) scale(.5)}18%{opacity:.95}100%{opacity:0;transform:translate(10px,-120px) scale(.15)}}@keyframes flare{from{transform:translate(0,0) scale(1);opacity:.5}to{transform:translate(8px,-10px) scale(1.12);opacity:.72}}'
  },
  iblis: {
    name: 'Iblis (Demon Sigil)', emoji: '😈', accent: ['#ff1f5a', '#b44cff'], glow: ['#ff1f5a', '#b44cff', '#3a0057'], deep: '#060109', unify: true,
    css: ':root{--muted:#b7a3c9}.card{box-shadow:0 0 0 1px rgba(200,40,110,.4),0 0 38px rgba(150,40,255,.26),0 26px 56px rgba(0,0,0,.78)}.card::after{box-shadow:inset 0 1px 0 rgba(255,120,190,.26),inset 0 0 60px rgba(90,0,120,.22)}.veil{background:linear-gradient(180deg,rgba(22,3,30,.55) 0%,rgba(11,2,18,.88) 38%,rgba(4,0,8,.985) 100%)}.grid{background-image:linear-gradient(rgba(255,40,110,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(150,60,255,.05) 1px,transparent 1px);background-size:30px 30px}.grain{background-image:radial-gradient(rgba(220,120,255,.09) 1px,transparent 1.3px)}.grain::after{content:\'\';position:absolute;width:250px;height:250px;right:-80px;top:56px;border-radius:50%;border:1.5px dashed rgba(255,40,110,.34);box-shadow:inset 0 0 0 16px transparent,inset 0 0 0 17px rgba(170,70,255,.24),0 0 34px rgba(255,31,90,.16);animation:spin 46s linear infinite}.grain::before{content:\'\';position:absolute;width:150px;height:150px;left:-50px;bottom:40px;border-radius:50%;border:1.5px dotted rgba(170,70,255,.3);animation:spin 30s linear infinite reverse}.o1{background:#ff1f5a;opacity:.46}.o2{background:#7a1cff;opacity:.42}.o3{background:#2a0044;opacity:.45}.topline{height:4px;background:linear-gradient(90deg,#1d0030,#ff1f5a,#b44cff,#ff1f5a,#1d0030);background-size:300% 100%;animation:slide 4.5s linear infinite;box-shadow:0 0 16px rgba(255,31,90,.7)}.sp{background:#e9a6ff;box-shadow:0 0 9px 2px rgba(190,80,255,.85)}.ico{background:linear-gradient(135deg,#3a0057,#ff1f5a);box-shadow:0 0 24px rgba(255,31,90,.55),0 10px 22px rgba(0,0,0,.55)}.ico::before{border-color:rgba(220,110,255,.4);box-shadow:0 0 30px rgba(170,70,255,.7)}.title{background:linear-gradient(90deg,#fff 20%,#f0b4ff);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 9px rgba(200,60,255,.55))}.eyebrow{letter-spacing:.22em;color:#c293dd}.badge{background:rgba(200,40,120,.18);border-color:rgba(220,90,170,.45);color:#ffd9f0}.foot{color:#9c78b3}'
  }
}

const ALIAS = {
  aurora: 'aurora', ungu: 'aurora',
  sunset: 'sunset', senja: 'sunset', oranye: 'sunset', orange: 'sunset',
  ocean: 'ocean', laut: 'ocean', biru: 'ocean',
  emerald: 'emerald', hijau: 'emerald', green: 'emerald',
  sakura: 'sakura', pink: 'sakura', bunga: 'sakura',
  gold: 'gold', emas: 'gold', royal: 'gold', kuning: 'gold',
  ruby: 'ruby', merah: 'ruby', red: 'ruby',
  mono: 'mono', abu: 'mono',
  obsidian: 'obsidian', midnight: 'obsidian', malam: 'obsidian', night: 'obsidian', neon: 'obsidian', gelap: 'obsidian', dark: 'obsidian', hitam: 'obsidian', vanxone: 'obsidian', default: 'obsidian',
  angker: 'angker', serem: 'angker', darkness: 'angker', horror: 'angker', kripta: 'angker', crypt: 'angker', necro: 'angker', hantu: 'angker',
  neraka: 'neraka', hell: 'neraka', hellfire: 'neraka', inferno: 'neraka', api: 'neraka', jahanam: 'neraka',
  iblis: 'iblis', setan: 'iblis', demon: 'iblis', devil: 'iblis', lucifer: 'iblis', sigil: 'iblis'
}
const normRich = (v) => ALIAS[String(v || '').trim().toLowerCase()] || ''

const richId = () => normRich(store.data.rich) || normRich(global.uiTheme) || 'obsidian'
const rich = () => RICH[richId()]
// tema neraka/iblis selalu satu warna (warna per kategori akan merusak suasananya); tema lain mengikuti .tema warna
const unify = () => (rich().unify === true ? true : typeof store.data.unify === 'boolean' ? store.data.unify : global.uiUnify === true)

function setRich(v) {
  const id = normRich(v)
  if (!id) return null
  store.data.rich = id
  store.flush()
  return id
}
function setUnify(v) {
  store.data.unify = !!v
  store.flush()
  return !!v
}

module.exports = { RICH, richId, rich, unify, setRich, setUnify, normRich }
