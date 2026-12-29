/* „Mi új az 1.2-ben?”: az új skank gitár menetben és akkordonként (a hangokat a Tools/build_webguitar.mjs készíti) */
(() => {
const Z = window.SZK, box = document.querySelector('#chords'); if (!Z || !box) return;
const $ = s => document.querySelector(s), { tr, UP, lang } = Z, SLOT = .5, LEAD = .03, PRE = .1, LOOP = 24;
const ROOT = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', lang === 'hu' ? 'H' : 'B'], TYPE = ['', 'm', '7', 'm7'];
let ctx, load, run = null, one = null, band = false, want = 0;
const msg = t => { $('#gMsg').textContent = t; };
function get() {
  ctx = Z.audio();
  return load ??= Promise.all(['chords', 'solo', 'band'].map(f => fetch(`${UP}audio/guitar-${f}.m4a`).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)))).then(b => {
    const x = b[0].getChannelData(0), n = x.findIndex(v => Math.abs(v) > .02);      // van böngésző, amelyik a tömörítés eleji csendet is benne hagyja
    const skew = Math.max(0, n / b[0].sampleRate - LEAD);
    return { b, skew: skew > .008 && skew < .2 ? skew : 0 };
  }).catch(e => { load = null; throw e; });
}
function label() { const e = $('#gPlay span'); e.dataset.i = run ? 'stop' : 'play'; e.textContent = tr(e.dataset.i); }
function hush() { if (one) { const { s, g } = one; g.gain.setTargetAtTime(0, ctx.currentTime, .008); s.stop(ctx.currentTime + .06); one = null; } }
function stop() { want++; if (run) { run.forEach(x => x.s.stop()); run = null; label(); } }
async function play() {
  Z.quiet(); window.KEYS?.stop(); hush(); const me = ++want; msg('');
  let d; try { d = await get(); } catch { if (me === want) msg(tr('ugE')); return; }
  if (me !== want) return;                                  // közben mást indítottak el
  const at = ctx.currentTime + .05;
  run = [1, 2].map(i => {
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = d.b[i]; s.loop = true; s.loopStart = PRE + d.skew; s.loopEnd = s.loopStart + LOOP;
    g.gain.value = (i === 2) === band ? 1 : 0; s.connect(g).connect(ctx.destination); s.start(at, s.loopStart); return { s, g };
  });
  label();
}
function set(b) {
  band = b; $('#gSolo').setAttribute('aria-pressed', !b); $('#gBand').setAttribute('aria-pressed', b);
  if (run) run.forEach((x, i) => x.g.gain.setTargetAtTime((i === 1) === b ? 1 : 0, ctx.currentTime, .02));
}
async function chord(i, b) {
  Z.quiet(); window.KEYS?.stop(); const me = ++want; msg('');
  b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 180);
  let d; try { d = await get(); } catch { if (me === want) msg(tr('ugE')); return; }
  if (me !== want) return;
  hush(); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = d.b[0]; s.connect(g).connect(ctx.destination);
  s.start(0, i * SLOT + LEAD - .005 + d.skew, SLOT - LEAD); one = { s, g };
}
ROOT.forEach((r, k) => TYPE.forEach((t, j) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = r + t; b.onclick = () => chord(k * 4 + j, b); box.append(b);
}));
$('#gPlay').onclick = () => run ? stop() : play();
$('#gSolo').onclick = () => set(false); $('#gBand').onclick = () => set(true);
/* egyszerre csak egy dolog szóljon: a többi lejátszó ezeket hívja */
const q = Z.quiet; Z.quiet = () => { q(); stop(); };
if (window.KEYS) { const k = window.KEYS.stop; window.KEYS.stop = () => { k(); stop(); }; } else window.KEYS = { stop };
})();
