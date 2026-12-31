/* Interaktív reggae-lecke: szólamonként kapcsolható, 4 ütemes hurkok és a rács (Tools/build_lesson.mjs készíti az oldalt és a hangokat) */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], X = window.LECKE, box = $('#lesson'), P = ['drums', 'bass', 'guitar', 'piano', 'organ', 'lead'];
const PAD = .1, len = g => 960 / X.grid[g].bpm;                 // 4 ütem a menet saját tempóján; a fájlok elején-végén 0,1 mp körbeforgó ráhagyás van
let ctx, bus, boost, cur = 'onedrop', on = new Set(P), srcs = [], gains = {}, t0 = 0, playing = false, building = false, joined = 0, want = 0, last = -1, shown = -1;
const cache = {}, msg = t => $('#lmsg').textContent = t;
const rows = $$('.lr[data-row]').map(r => ({ el: r, k: r.dataset.row, of: r.dataset.of, c: [...r.querySelectorAll('i')] })), nums = [...$('.lnum .lc').children], chs = [...$('#lch').children];
function seam(b, LEN) {                                                // a tömörítés miatt a hurok két vége kissé eltér: 20 ms átúszás a hurok eleje előtti ráhagyásba
  const r = b.sampleRate, p = Math.round(PAD * r), n = Math.round(LEN * r), m = Math.round(.02 * r);
  for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 1; i <= m; i++) { const w = 1 - (i - 1) / m; d[p + n - i] = d[p + n - i] * (1 - w) + d[p - i] * w; } }
  return b;
}
function load(g) {
  return cache[g] ??= Promise.all(P.map(p => fetch(`${box.dataset.hang}${g}-${p}.m4a`).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).then(b => seam(b, len(g))))).catch(e => { delete cache[g]; throw e; });
}
function bar(b) {                                                 // egy ütem kirajzolása
  if (b === shown) return; shown = b;
  rows.forEach(r => r.c.forEach((c, i) => c.dataset.v = X.grid[cur].r[r.k][b * 16 + i]));
  chs.forEach((c, i) => { c.textContent = X.grid[cur].ch[i]; c.classList.toggle('on', i === b); });
}
function head(s) { if (s === last) return; [...rows.map(r => r.c), nums].forEach(c => { c[last]?.classList.remove('now'); c[s]?.classList.add('now'); }); last = s; }
function ui() {
  $$('.lp').forEach(b => b.setAttribute('aria-pressed', on.has(b.dataset.part)));
  rows.forEach(r => r.el.classList.toggle('mute', !on.has(r.of)));
  $$('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === cur));
  box.classList.toggle('playing', playing); $('#lplay').setAttribute('aria-label', playing ? X.ui.stop : X.ui.play); $('#lbuild').setAttribute('aria-pressed', building);
}
/* a teljes zenekar az eredeti arányokkal szól; ha csak halk hangszer van bekapcsolva (például az orgona egyedül), legfeljebb 12 dB-lel hangosabb */
function lift() { const s = P.reduce((a, p, i) => a + (on.has(p) ? 10 ** ((X.grid[cur].l?.[i] ?? -20) / 10) : 0), 0); return s ? 10 ** (Math.min(12, Math.max(0, -26 - 10 * Math.log10(s))) / 20) : 1; }
function mix() { for (const p of P) gains[p]?.gain.setTargetAtTime(on.has(p) ? 1 : 0, ctx.currentTime, .012); boost.gain.setTargetAtTime(lift(), ctx.currentTime, .03); }
function halt() { for (const s of srcs) { try { s.g.gain.setTargetAtTime(0, ctx.currentTime, .015); s.stop(ctx.currentTime + .1); } catch {} } srcs = []; gains = {}; }
function stop() { want++; halt(); playing = building = false; head(-1); shown = -1; bar(0); msg(''); ui(); }
async function start() {
  const id = ++want;
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); bus = ctx.createDynamicsCompressor();
    Object.assign(bus.threshold, { value: -4 }); bus.knee.value = 0; bus.ratio.value = 20; bus.attack.value = .002; bus.release.value = .08; bus.connect(ctx.destination); boost = ctx.createGain(); boost.connect(bus);
  }
  ctx.resume(); if (!cache[cur]) msg(X.ui.load);
  let bufs; try { bufs = await load(cur); } catch { if (id === want) { stop(); msg(X.ui.err); } return; }
  if (id !== want) return;
  halt(); t0 = ctx.currentTime + .06; joined = 0; boost.gain.setTargetAtTime(lift(), ctx.currentTime, .01);
  bufs.forEach((b, i) => {
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + len(cur);
    g.gain.value = on.has(P[i]) ? 1 : 0; s.connect(g).connect(boost); s.start(t0, PAD); s.g = g; srcs.push(s); gains[P[i]] = g;
  });
  playing = true; shown = -1; msg(building ? X.ui.only : ''); ui(); requestAnimationFrame(frame);
}
function frame() {
  if (!playing) return;
  const LEN = len(cur), t = Math.max(0, ctx.currentTime - t0 - (ctx.outputLatency || 0)), n = Math.floor(t / LEN);
  if (building && n > joined) { joined = n; if (n < P.length) on.add(P[n]); if (n >= P.length - 1) building = false; msg(''); mix(); ui(); }
  const s = Math.min(63, Math.floor(t % LEN / LEN * 64)); bar(s >> 4); head(s & 15);
  requestAnimationFrame(frame);
}
$('#lplay').onclick = () => playing ? stop() : start();
$('#lbuild').onclick = () => { building = true; on = new Set(['drums']); ui(); start(); };
$$('.lp').forEach(b => b.onclick = () => { building = false; msg(''); on.has(b.dataset.part) ? on.delete(b.dataset.part) : on.add(b.dataset.part); if (ctx) mix(); ui(); });
$$('[data-g]').forEach(b => b.onclick = () => { if (b.dataset.g === cur) return; cur = b.dataset.g; $('#ltip').textContent = X.tip[cur]; $('#lbpm').textContent = X.grid[cur].bpm + ' BPM'; shown = -1; if (playing) { halt(); start(); } else bar(0); ui(); });
$$('[data-keys]').forEach(f => {                                  // kis billentyűzet-rajz a megjelölt hangokkal
  const k = f.dataset.keys.split(',').map(Number), W = [0, 2, 4, 5, 7, 9, 11], B = [[1, 1], [3, 2], [6, 4], [8, 5], [10, 6]], r = (x, w, h, n, c) => `<rect x="${x}" y="1" width="${w}" height="${h}" rx="3" class="${c}${k.includes(n) ? ' hit' : ''}"/>`;
  f.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 212 112" aria-hidden="true">${W.map((n, i) => r(1 + i * 30, 29, 110, n, 'w')).join('')}${B.map(([n, i]) => r(i * 30 - 8, 18, 68, n, 'b')).join('')}</svg>`);
});
window.LESSON = { load, state: () => ({ cur, on: [...on], playing, building, srcs: srcs.length, level: () => { const a = ctx.createAnalyser(); bus.connect(a); return a; } }) };
bar(0); ui();
})();
