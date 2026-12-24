/* Megszólaltatható billentyűzet: a hangok a pluginből felvéve (Tools/build_webkeys.mjs), minden harmadik félhang. */
(() => {
const Z = window.SZK; if (!Z) return;
const $ = s => document.querySelector(s), { tr, UP, lang } = Z;
const B = '#8fd3f4', G = '#47c46b', R = '#f2574b', Y = '#f4bf4a';
const third = b => Array.from({ length: 9 }, (_, i) => b + 1 + i * 3);
const PADS = [[36, 'Kick'], [37, 'Side stick'], [38, 'Snare'], [42, 'Hi-hat'], [46, 'Open hi-hat'], [43, 'Low tom'], [48, 'High tom'], [49, 'Crash']];
const SET = {
  bubble: { name: 'Bubble organ', c: B, base: 60, notes: third(60) }, skankkeys: { name: 'Skank keys', c: B, base: 60, notes: third(60) },
  bass: { name: 'Dub bass', c: G, base: 36, notes: third(36) }, melodica: { name: 'Melodica', c: Y, base: 60, notes: third(60) },
  drums: { name: 'Drums', c: R, notes: PADS.map(p => p[0]) }
};
const BPM = 76, STEP = 60 / BPM / 4, MAX = 12;
const CODES = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK', 'KeyO', 'KeyL', 'KeyP', 'Semicolon', 'Quote'];
const PCODES = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK'];
const CAP = Object.assign({ Semicolon: ';', Quote: "'" }, lang === 'hu' ? { KeyY: 'Z', Semicolon: 'É', Quote: 'Á' } : {});
const cap = c => CAP[c] ?? c.slice(3);

/* ---------- hang ---------- */
let ctx, out, send, wetG, echo = false, inst = 'skankkeys', oct = 0, state = '';
const bufs = {}, voices = new Set(), held = new Map();         // held: melyik ujj / billentyű melyik hangot tartja
function audio() {
  ctx = Z.audio();
  if (out) return;
  try { navigator.audioSession.type = 'playback'; } catch {}
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 4; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .12;
  out = ctx.createGain(); out.gain.value = .85; out.connect(lim).connect(ctx.destination);
  send = ctx.createGain(); send.gain.value = 0;               // echo: pontozott nyolcad, szűrt visszacsatolás
  const d = ctx.createDelay(2), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), fb = ctx.createGain();
  d.delayTime.value = STEP * 3; hp.type = 'highpass'; hp.frequency.value = 260; lp.type = 'lowpass'; lp.frequency.value = 2300; fb.gain.value = .5;
  wetG = ctx.createGain(); wetG.gain.value = .55;
  send.connect(d); d.connect(hp).connect(lp).connect(fb).connect(d); lp.connect(wetG).connect(out);
}
function load(id) {
  audio();
  return bufs[id] ??= Promise.all(SET[id].notes.map(async n => {
    const r = await fetch(`${UP}keys/${id}/${n}.m4a`); if (!r.ok) throw r.status;
    const b = await ctx.decodeAudioData(await r.arrayBuffer()), x = b.getChannelData(0);
    let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v));
    let a = 0; while (a < x.length && Math.abs(x[a]) < pk * .004) a++;
    return [n, { b, at: Math.max(0, a - 48) / b.sampleRate }];
  })).then(e => bufs[id] = new Map(e)).catch(e => { delete bufs[id]; throw e; });
}
const ready = id => bufs[id] instanceof Map;
function fire(id, note, when = ctx.currentTime, vol = 1) {
  const m = bufs[id], near = [...m.keys()].reduce((a, b) => Math.abs(b - note) < Math.abs(a - note) ? b : a), z = m.get(near);
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = z.b; s.playbackRate.value = 2 ** ((note - near) / 12);
  g.gain.setValueAtTime(vol, when); s.connect(g); g.connect(out); g.connect(send); s.start(when, z.at);
  const v = { id, note, g, end(t = ctx.currentTime, tc = id === 'melodica' ? .045 : .035) { if (v.off) return; v.off = 1; g.gain.setTargetAtTime(0, t, tc); s.stop(t + tc * 8); } };
  s.onended = () => { voices.delete(v); g.disconnect(); }; voices.add(v);
  if (id === 'drums' && note === 42) voices.forEach(o => { if (o.id === 'drums' && o.note === 46) o.end(when, .012); });
  const live = [...voices].filter(o => !o.off && o.id === id); if (live.length > MAX) live[0].end(undefined, .01);
  return v;
}
function say(k) { state = k; $('#kMsg').textContent = k ? tr(k) : ''; }
async function down(who, note) {
  if (held.has(who)) up(who);
  const h = { note, id: inst }; held.set(who, h); mark(note, true);
  Z.quiet(); audio();
  if (!ready(inst)) { say('kLoad'); try { await load(h.id); say(''); } catch { say('kErr'); return; } if (h.id !== inst) return; }
  h.v = fire(h.id, note);
  if (h.gone && h.id !== 'drums') h.v.end(ctx.currentTime + .25);           // betöltés közben már elengedte: rövid hang
}
function up(who) {
  const h = held.get(who); if (!h) return; held.delete(who); h.gone = true;
  if (![...held.values()].some(o => o.note === h.note)) mark(h.note, false);
  if (h.id !== 'drums') h.v?.end();
}
const allUp = () => [...held.keys()].forEach(up);
const mark = (n, on) => $(`#kb [data-n="${n}"]`)?.classList.toggle('down', on);

/* ---------- dobalap: négyütemes one drop, a dobpadok hangjaiból ---------- */
let beat = null;
const HAT = [.55, 0, .3, 0, .45, 0, .3, 0, .6, 0, .3, 0, .45, 0, .34, 0];
function beatStep(i, t) {
  const s = i % 16, bar = (i >> 4) % 4, sw = s % 4 === 2 ? STEP * .28 : 0;
  if (HAT[s] && !(bar === 3 && s === 14)) fire('drums', 42, t + sw, HAT[s]);
  if (s === 8) { fire('drums', 36, t, .72); fire('drums', 37, t, .95); }
  if (bar === 1 && s === 14) fire('drums', 37, t + sw, .4);
  if (bar === 3) { if (s === 14) fire('drums', 46, t + sw, .42); if (s === 13) fire('drums', 38, t, .22); if (s === 15) fire('drums', 38, t, .32); }
}
async function beatOn() {
  Z.quiet(); audio(); const b = beat = { i: 0 }; press('#kBeat', true);
  if (!ready('drums')) { say('kLoad'); try { await load('drums'); say(''); } catch { say('kErr'); beatOff(); return; } }
  if (beat !== b) return;
  b.t = ctx.currentTime + .08;
  const go = () => { if (b.t < ctx.currentTime - .3) b.t = ctx.currentTime + .05; while (b.t < ctx.currentTime + .25) { beatStep(b.i++, b.t); b.t += STEP; } };
  go(); b.h = setInterval(go, 60);
}
function beatOff() { if (!beat) return; clearInterval(beat.h); beat = null; press('#kBeat', false); }
const press = (s, on) => $(s).setAttribute('aria-pressed', on);

/* ---------- felület ---------- */
const kb = $('#kb'), narrow = matchMedia('(max-width:700px)'), BLK = [1, 3, 6, 8, 10];
function draw() {
  allUp(); const S = SET[inst]; kb.style.setProperty('--c', S.c); kb.className = inst === 'drums' ? 'kpads' : 'piano'; kb.replaceChildren();
  $('#kOct').hidden = !narrow.matches || inst === 'drums';
  [...$('#kInst').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.id === inst));
  const add = (n, cls, name, code) => { const k = document.createElement('i'); k.className = cls; k.dataset.n = n; if (name) { const s = document.createElement('span'); s.textContent = name; k.append(s); } if (code) { const b = document.createElement('b'); b.textContent = cap(code); k.append(b); } kb.append(k); return k; };
  if (inst === 'drums') return PADS.forEach(([n, t], i) => add(n, 'kpad', t, PCODES[i]));
  const N = narrow.matches ? 12 : 24, W = narrow.matches ? 8 : 15, from = S.base + (narrow.matches ? oct * 12 : 0); let w = 0;
  for (let i = 0; i <= N; i++) {
    const n = from + i, blk = BLK.includes(i % 12), k = add(n, blk ? 'bk' : 'wk', i % 12 || blk ? '' : 'C' + (n / 12 - 1), CODES[n - from]);
    if (blk) k.style.left = `${(w - .3) / W * 100}%`; else { k.style.left = `${w / W * 100}%`; w++; }
    k.style.width = `${(blk ? .6 : 1) / W * 100}%`;
  }
}
Object.entries(SET).forEach(([id, s]) => {
  const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; b.textContent = s.name; b.style.setProperty('--fam', s.c);
  b.onclick = () => { inst = id; draw(); if (!ready(id)) { say('kLoad'); load(id).then(() => inst === id && say(''), () => say('kErr')); } else say(''); };
  $('#kInst').append(b);
});
$('#kBeat').onclick = () => beat ? beatOff() : beatOn();
$('#kEcho').onclick = () => { audio(); echo = !echo; press('#kEcho', echo); send.gain.setTargetAtTime(echo ? 1 : 0, ctx.currentTime, .02); };
$('#kLo').onclick = () => { oct = 0; octs(); }; $('#kHi').onclick = () => { oct = 1; octs(); };
const octs = () => { press('#kLo', !oct); press('#kHi', !!oct); draw(); };
narrow.addEventListener('change', draw);

const at = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('#kb [data-n]');
kb.addEventListener('pointerdown', e => { if (e.button) return; const k = at(e); if (!k) return; e.preventDefault(); try { kb.setPointerCapture(e.pointerId); } catch {} down('p' + e.pointerId, +k.dataset.n); });
kb.addEventListener('pointermove', e => { const h = held.get('p' + e.pointerId); if (!h || h.id === 'drums') return; const k = at(e); if (k && +k.dataset.n !== h.note) down('p' + e.pointerId, +k.dataset.n); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => kb.addEventListener(t, e => up('p' + e.pointerId)));
addEventListener('pointerup', () => { if (ctx && ctx.state !== 'running') ctx.resume(); });        // telefonon csak az ujj felengedése engedi el a hangot
kb.addEventListener('contextmenu', e => e.preventDefault());

let seen = false;                                              // a betűk csak akkor szólnak, amikor a billentyűzet látszik
new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; if (!seen) allUp(); }, { threshold: .4 }).observe(kb);
const typing = e => e.target.closest?.('input,textarea,select,[contenteditable]') || document.querySelector('dialog[open]');
addEventListener('keydown', e => {
  if (!seen || e.ctrlKey || e.metaKey || e.altKey || typing(e)) return;
  const i = (inst === 'drums' ? PCODES : CODES).indexOf(e.code); if (i < 0) return;
  const k = inst === 'drums' ? PADS[i][0] : SET[inst].base + (narrow.matches ? oct * 12 : 0) + i;
  e.preventDefault(); if (e.repeat || held.has(e.code)) return; down(e.code, k);
});
addEventListener('keyup', e => up(e.code)); addEventListener('blur', allUp);
document.addEventListener('visibilitychange', () => { if (document.hidden) { allUp(); beatOff(); } });
window.KEYS = { stop: beatOff };
draw();
navigator.keyboard?.getLayoutMap?.().then(m => { CODES.forEach(c => { const v = m.get(c); if (v) CAP[c] = v.toUpperCase(); }); if (!held.size) draw(); }).catch(() => {});
})();
