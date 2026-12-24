/* Ingyenes MIDI-csomag: a menetek meghallgatása (Tools/build_midi.mjs készíti a fájlokat) */
(() => {
const Z = window.SZK, box = document.querySelector('#midiList'); if (!Z || !box) return;
const { tr, UP } = Z, a = new Audio(), rows = [...box.querySelectorAll('li')]; a.preload = 'none'; let cur = null;
function draw() {
  rows.forEach(r => { const on = r === cur, b = r.querySelector('.play'); r.classList.toggle('playing', on); b.setAttribute('aria-label', `${r.querySelector('h3').textContent}: ${tr(on ? 'stop' : 'play')}`); if (!on) r.style.setProperty('--p', 0); });
}
function stop() { if (!cur) return; cur = null; a.pause(); draw(); }
rows.forEach(r => r.querySelector('.play').onclick = () => {
  if (r === cur) return stop();
  Z.quiet(); window.KEYS?.stop(); cur = r; a.src = `${UP}audio/midi-${r.dataset.midi}.m4a`; draw();
  a.play().catch(e => { if (e.name !== 'AbortError') stop(); });
});
a.ontimeupdate = () => { if (cur && a.duration) cur.style.setProperty('--p', a.currentTime / a.duration); };
a.onended = stop;
/* egyszerre csak egy dolog szóljon: a többi lejátszó ezeket hívja */
const q = Z.quiet; Z.quiet = () => { q(); stop(); };
if (window.KEYS) { const k = window.KEYS.stop; window.KEYS.stop = () => { k(); stop(); }; } else window.KEYS = { stop };
document.querySelector('#midiDl').addEventListener('click', () => Z.count('letoltes-midi'));
draw();
})();
