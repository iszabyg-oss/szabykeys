(() => {
const C = window.SZABY, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };

/* ---------- szovegek: a magyar a HTML-ben van, az angol itt ---------- */
const EN = {
  skip: 'Skip to content', n1: 'Video', n2: 'Instruments', n3: 'Dub effects', n4: 'On stage', n5: 'Questions', menu: 'Menu', dl: 'Download',
  h1: 'The whole reggae band under your fingers.',
  lead: 'Bubble organ, skank keys, roots bass, horns, drums and a full dub desk. A free instrument for Mac and Windows.',
  cta1: 'Download free', cta2: 'Watch the video',
  fine: 'Works in Logic Pro, Ableton Live, Cubase, Reaper and other hosts, or on its own.',
  heroAlt: 'The Szaby Keys window: instrument list, drum pads, dub effects and keyboard',
  vH: 'See what it does', vP: 'Every sound in the video comes from Szaby Keys. The narration is in Hungarian.',
  iH: 'Pick an instrument and listen', iP: '16 instruments and more than 80 presets. These recordings have no effects on them: this is what comes out of the plugin.',
  prev: 'Previous instrument', next: 'Next instrument',
  dH: 'Then bring in the dub', dP: 'Tape echo, spring reverb, tape drive, chorus, phaser and a sweeping dub filter. Each has its own switch, and they follow the tempo of your song.',
  abH: 'Same riff, two worlds', abP: 'Press play and switch while it runs.', play: 'Play', stop: 'Stop', dry: 'Dry', wet: 'Echo, spring, tape',
  fxP: 'Eight pads straight from the sound system. Hit them.',
  splitAlt: 'Split keyboard: bass in the left hand, piano in the right', sH: 'Bass in the left hand, skank in the right',
  sP: 'The Split button divides the keyboard. Each side gets its own instrument, volume and transpose, and you set the split point by playing a key.',
  stageAlt: 'Stage view: setlist, lyrics and chords', tH: 'The whole gig on one screen',
  tP: 'The “On the stage” view shows your setlist, lyrics and chords in large type. Store several sounds with every song and step to the next one with a single button.',
  m1: 'Your own samples', m1d: 'Four pads that take any audio file you drop on them.',
  m2: 'Other plugins in the chain', m2d: 'Run up to four external VST3 or Audio Unit instruments through the dub effects.',
  m3d: 'Click a knob, turn a control on your hardware, and they are linked.',
  m4: 'Tempo and tuning', m4d: 'Follows the tempo of your host, and tunes to the band when the band is not at 440 Hz.',
  lH: 'Download', lP: 'Free, no sign-up. Pick your computer and the download starts right away.',
  os1: 'M1, M2, M3, M4 or newer', os2: 'macOS 10.13 or newer', os3: 'Windows 10 or 11, 64-bit',
  lF: 'Not sure which Mac you have? Apple menu, then “About This Mac”: if the Chip line says Apple, choose the first one.',
  macH: 'Installing on a Mac', mac1: 'Double-click the downloaded file.',
  mac2: 'If macOS will not open it, go to System Settings, “Privacy & Security”, scroll down and choose “Open Anyway”.',
  mac3: 'Go through the installer, then restart your music software.',
  winH: 'Installing on Windows', win1: 'Double-click the downloaded file.',
  win2: 'If Windows shows a blue warning, choose “More info”, then “Run anyway”.',
  win3: 'Go through the installer, then let your music software scan for the new VST3 plugin.',
  getH: 'What you get', get1: 'VST3 plugin for Mac and Windows', get2: 'Audio Unit for Mac (Logic Pro, GarageBand, MainStage)', get3: 'A standalone app that needs no host', get4: 'All the recorded samples',
  qH: 'Common questions',
  q1: 'Is it really free?', a1: 'Yes. Every instrument and effect is included, with no time limit. If you like it you can support it with a coffee, but you do not have to.',
  q2: 'Why does my computer warn me when I install it?', a2: 'The installer has no paid developer signature, so macOS and Windows do not recognise its maker. The installation steps above show how to open it. Only download it from this page.',
  q3: 'I cannot see the plugin in Logic Pro. What now?', a3: 'Quit Logic and open it again. If it is still missing, open the Plug-in Manager in Settings, find Szaby Keys and rescan it.',
  q4: 'Do I need music software or a MIDI keyboard?', a4: 'No music software needed: it also runs as a standalone app. You can play the on-screen keys with the mouse, but a MIDI keyboard is where it comes alive.',
  q5: 'Why is the download so large?', a5: 'It contains recordings of real instruments: pianos, horns, drums, percussion, bass guitar and melodica.',
  cH: 'Like it? Buy me a coffee.', cP: 'Szaby Keys is made by a reggae musician. Every coffee helps new sounds and fixes happen.', cB: 'Buy me a coffee', soon: 'Support opens soon.',
  credits: 'Samples: Salamander Grand Piano by Alexander Holm (<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, shortened); Versilian Studios, Karoryfer Samples and Adequate Sounds (CC0). Fonts: Bricolage Grotesque, Barlow, DotGothic16 (SIL OFL). Product names are trademarks of their owners.',
  priv: 'This page uses no cookies and does not track you.',
  privC: 'This page uses no cookies. Visits and clicks on the download and support buttons are counted anonymously by <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a>: the referring site, country, browser and screen size.',
  phone: 'You are on a phone. Szaby Keys runs on a computer, so open this page there to download it.', day: 'Day mode', night: 'Night mode',
  close: 'Close', tyH: 'Your download is starting', tyP: 'Szaby Keys is free. If you enjoy it, buy me a coffee: that is what the next sounds are made of.',
  later: 'Not now, just the download', afterH: 'Once it has downloaded', again: 'Nothing happened?', againL: 'Download again', os2t: 'Mac, Intel'
};
const HU = { stop: 'Megállítás', day: 'Nappali', night: 'Éjszakai' };
$$('[data-i]').forEach(e => HU[e.dataset.i] ??= e.innerHTML);
$$('[data-i-alt]').forEach(e => HU[e.dataset.iAlt] = e.alt);
$$('[data-i-label]').forEach(e => HU[e.dataset.iLabel] ??= e.getAttribute('aria-label'));
let lang = new URLSearchParams(location.search).get('lang') || load('szaby-lang') || ((navigator.language || 'hu').startsWith('hu') ? 'hu' : 'en');
if (lang !== 'en') lang = 'hu';
const tr = k => (lang === 'en' ? EN : HU)[k] ?? HU[k];

/* ---------- hangszerek ---------- */
const B = '#8fd3f4', G = '#47c46b', R = '#f2574b', Y = '#f4bf4a';
const INST = [
  ['bubble', 'Bubble organ', 'Sine Bubble Offbeat', B, 'Kerek, tiszta bubble az offbeatre. A kitartott akkordot a beépített minta lüktetteti, tempóra.', 'A round, pure bubble for the offbeat. Hold a chord and the built-in pattern pulses it in tempo.'],
  ['reggaeorgan', 'Reggae organ', 'Reggae Organ Bubble', B, 'Húzókás orgona reggae-regisztrációkkal és kész bubble-mintával.', 'Drawbar organ with reggae registrations and a ready-made bubble pattern.'],
  ['tonewheel', 'Tonewheel organ', 'Tonewheel Gospel', B, 'Kilenc húzóka, ütőhang, vibrato és forgó hangszóró, lassan vagy gyorsan.', 'Nine drawbars, percussion, vibrato and a rotary speaker, slow or fast.'],
  ['skankkeys', 'Skank keys', 'Rub-a-Dub Keys', B, 'Elektromos zongora a feszes offbeat akkordokhoz, sztereó tremolóval.', 'Electric piano for tight offbeat chords, with stereo tremolo.'],
  ['clav', 'Clav', 'Clav Skank', B, 'Öt klavi-modell. Húrok, hangszedők és a felengedés kattanása, a moduláció kerékkel nyíló wah.', 'Five clav models: strings, pickups, the key-off click, and a wah on the mod wheel.'],
  ['grand', 'Grand piano', 'Concert Grand', B, 'Felvett koncertzongora fél pedállal és una cordával.', 'A recorded concert grand with half-pedal and una corda.'],
  ['upright', 'Upright piano', 'Upright Reggae Piano', B, 'Felvett pianínó, a hetvenes évek reggae-stúdióinak zongorája.', 'A recorded upright, the studio piano of 70s reggae.'],
  ['honky', 'Honky-tonk', 'Honky-tonk Skank', B, 'Ugyanaz a pianínó kicsit elhangolva, mint egy öreg kocsmazongora.', 'The same upright slightly out of tune, like an old bar piano.'],
  ['bass', 'Dub bass', 'Roots Flatwound Bass', G, 'Meleg, tompa roots basszusgitár csöves erősítőn át.', 'Warm, muted roots bass guitar through a tube amp.'],
  ['sine', 'Sine', 'Pure Sine', G, 'Tiszta szinusz a legmélyebb basszusokhoz, állítható melegséggel.', 'A clean sine for the deepest bass, with adjustable warmth.'],
  ['drums', 'Drums', 'Roots One Drop Kit', R, 'Öt készlet az élő roots dobtól a 808-ig, padokra kiosztva.', 'Five kits from live roots drums to the 808, laid out on pads.'],
  ['percussion', 'Percussion', 'Roots Percussion', R, '48 felvett ütés: conga, bongo, cajón, shaker, kolomp és fa.', '48 recorded hits: congas, bongos, cajón, shakers, bells and wood.'],
  ['guitar', 'Skank guitar', 'Skank Guitar', Y, 'Csattanó skank akkordok egyetlen billentyűről.', 'Chopped skank chords from a single key.'],
  ['rootshorns', 'Roots horns', 'Roots Reggae Horns', Y, 'Felvett trombita, tenorszaxofon és harsona. A rövid hang odacsap, a hosszú kinyílik.', 'Recorded trumpet, tenor sax and trombone. Short notes stab, long notes open up.'],
  ['hornsection', 'Horn section', 'Horn Section Shakes', Y, 'Öttagú fúvósszekció. Egy ujjal játszod a dallamot, a letétet hozzárakja.', 'A five-piece section. Play the tune with one finger and it adds the voicing.'],
  ['melodica', 'Melodica', 'Melodica Roots', Y, 'A dub jellegzetes, levegős szólóhangja, valódi melodikáról felvéve.', 'The breathy lead voice of dub, recorded from a real melodica.']
];
let cur = 3;
const rail = $('#rail'), deckImg = $('#deckImg'), stage = $('.stage');
INST.forEach((x, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = x[1]; b.style.setProperty('--fam', x[3]);
  b.onclick = () => { if (i === cur && playing) return halt(); pick(i, true); };
  rail.append(b);
});
const day = () => root.dataset.skin === 'day';
const img = k => `img/${k}${day() ? '-day' : ''}`;
function show() {
  const x = INST[cur];
  [...rail.children].forEach((b, i) => b.setAttribute('aria-pressed', i === cur));
  deckImg.src = img('deck-' + x[0]) + '.webp';
  $('#lcd1').textContent = String(cur + 1).padStart(2, '0') + ' ' + x[2].toUpperCase();
  $('#lcd2').textContent = x[1].toUpperCase();
  $('#desc').textContent = lang === 'en' ? x[5] : x[4];
}
function pick(i, go) {
  cur = (i + INST.length) % INST.length; show();
  const b = rail.children[cur];
  if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  if (go) start(); else { halt(); au.removeAttribute('src'); tick(); }
}

/* ---------- hang ---------- */
let ctx, an, wave; const au = new Audio(); let playing = false;
function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    an = ctx.createAnalyser(); an.fftSize = 1024; wave = new Float32Array(an.fftSize);
    ctx.createMediaElementSource(au).connect(an); an.connect(ctx.destination);
  }
  if (ctx.state !== 'running') ctx.resume();
}
function start() {
  audio(); abStop(); $('#promo').pause();
  const src = `audio/${INST[cur][0]}.m4a`;
  if (!au.src.endsWith(src)) au.src = src;
  playing = true; label(); au.play().catch(e => { if (e.name !== 'AbortError') halt(); });
  requestAnimationFrame(tick);
}
function halt() { playing = false; au.pause(); label(); }
function label() { stage.classList.toggle('playing', playing); $('#play').setAttribute('aria-label', tr(playing ? 'stop' : 'play')); }
au.onended = () => { au.currentTime = 0; halt(); tick(); };
$('#play').onclick = () => playing ? halt() : start();
$('#prev').onclick = () => pick(cur - 1, playing);
$('#next').onclick = () => pick(cur + 1, playing);

/* a lemez: a plugin kepen levo bakelit helyere rajzolva, elo hullamformaval */
const cv = $('#vinyl'), g = cv.getContext('2d'); let ang = 0, last = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function vinyl() {
  const W = cv.width, c = W / 2, r = c - 6;
  g.clearRect(0, 0, W, W);
  g.fillStyle = '#060807'; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill();
  g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.045)';
  for (let q = r * .5; q < r - 4; q += 7) { g.beginPath(); g.arc(c, c, q, 0, 7); g.stroke(); }
  const s = g.createConicGradient(.7, c, c);
  [[0, .13], [.09, 0], [.41, 0], [.5, .13], [.59, 0], [.91, 0], [1, .13]].forEach(([p, a]) => s.addColorStop(p, `rgba(255,255,255,${a})`));
  g.fillStyle = s; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill();
  if (an && playing) an.getFloatTimeDomainData(wave);
  g.beginPath();
  const N = 256;
  for (let i = 0; i <= N; i++) {
    const k = i % N, w = Math.min(1, Math.min(k, N - k) / 20), v = an && playing ? wave[k * 2] * w : 0;
    const q = r * .72 + Math.max(-1, Math.min(1, v * 1.7)) * r * .22, a = i / N * Math.PI * 2 - Math.PI / 2;
    g.lineTo(c + Math.cos(a) * q, c + Math.sin(a) * q);
  }
  g.strokeStyle = INST[cur][3]; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke();
  if (deckImg.complete && deckImg.naturalWidth) {           // a cimke a valodi kepbol, forgatva
    const lr = r * .44;
    g.save(); g.translate(c, c); g.rotate(ang); g.beginPath(); g.arc(0, 0, lr, 0, 7); g.clip();
    g.drawImage(deckImg, 140 - 46, 136 - 46, 92, 92, -lr, -lr, lr * 2, lr * 2); g.restore();
  }
}
function tick(t = 0) {
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
  if (playing && !calm) ang += dt * 3.49;                   // 33 1/3 fordulat/perc
  vinyl();
  const s = au.currentTime || 0;
  $('#lcdT').textContent = '0:' + String(Math.floor(s)).padStart(2, '0');
  $('#lcdBar').style.transform = `scaleX(${au.duration ? s / au.duration : 0})`;
  if (playing) requestAnimationFrame(tick);
}
deckImg.addEventListener('load', vinyl);

/* szaraz / dub: ket egyszerre futo felvetel, csak a hangerejuk valt */
let ab = null, abLoad, wet = false;
async function abStart() {
  audio(); halt(); $('#promo').pause();
  abLoad ??= Promise.all(['ab-dry', 'ab-dub'].map(f => fetch(`audio/${f}.m4a`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b))));
  let bufs; try { bufs = await abLoad; } catch { abLoad = null; return; }
  if (ab) return;
  const at = ctx.currentTime + .05;
  ab = bufs.map((b, i) => {
    const s = ctx.createBufferSource(), v = ctx.createGain();
    s.buffer = b; s.loop = true; v.gain.value = (i === 1) === wet ? 1 : 0; s.connect(v).connect(ctx.destination); s.start(at); return { s, v };
  });
  abLabel();
}
function abStop() { if (!ab) return; ab.forEach(x => x.s.stop()); ab = null; abLabel(); }
function abLabel() { const e = $('#abPlay span'); e.dataset.i = ab ? 'stop' : 'play'; e.textContent = tr(e.dataset.i); }
function abSet(w) {
  wet = w; $('#abDry').setAttribute('aria-pressed', !w); $('#abDub').setAttribute('aria-pressed', w);
  if (ab) ab.forEach((x, i) => x.v.gain.setTargetAtTime((i === 1) === w ? 1 : 0, ctx.currentTime, .02));
}
$('#abPlay').onclick = () => ab ? abStop() : abStart();
$('#abDry').onclick = () => abSet(false); $('#abDub').onclick = () => abSet(true);

/* Sound FX padek */
const FX = [
  ['Dub siren', R, '<path d="M9 36h30M13 30a11 11 0 0 1 22 0zM24 6v6M8 14l4 4M40 14l-4 4"/>'],
  ['Air horn', Y, '<path d="M6 20h14L40 9v30L20 28H6z"/>'],
  ['Laser', G, '<path d="M4 26l6-10 7 18 7-18 7 18 5-10"/><circle cx="42" cy="24" r="1.500"/>'],
  ['Gunshot', R, '<path d="M24 5v11M24 32v11M5 24h11M32 24h11M11 11l7 7M37 11l-7 7M11 37l7-7M37 37l-7-7"/>'],
  ['Bomb', Y, '<circle cx="21" cy="29" r="13"/><path d="M29 18c2-6 5-9 11-8"/>'],
  ['Spring crash', G, '<path d="M3 24h4l3-12 4 24 4-24 4 24 4-24 4 24 4-24 3 12h5"/>'],
  ['Echo spin', R, '<path d="M24 24c0-3 5-3 5 1 0 6-11 6-11-2 0-10 17-10 17 2 0 14-23 14-23-2C12 7 41 7 41 25c0 11-8 17-17 17"/>'],
  ['Rewind', Y, '<path d="M23 12v24L6 24zM42 12v24L25 24z"/>']
];
FX.forEach(([n, c, d]) => {
  const b = document.createElement('button'); b.className = 'pad'; b.type = 'button'; b.style.setProperty('--c', c);
  b.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg><span>${n}</span>`;
  const a = new Audio(); a.preload = 'none'; a.src = `audio/fx-${n.toLowerCase().replace(' ', '-')}.m4a`;
  b.onclick = () => { a.currentTime = 0; a.play().catch(() => {}); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 160); };
  $('#pads').append(b);
});

/* ---------- video: telefonon az allo valtozat ---------- */
const v = $('#promo'), tall = matchMedia('(max-width:700px) and (orientation:portrait)').matches;
$('.screen').classList.toggle('tall', tall);
v.poster = `img/poster-${tall ? 'tall' : 'wide'}.webp`; v.src = `media/promo-${tall ? 'tall' : 'wide'}.mp4`;
v.onplay = () => { halt(); abStop(); };

/* ---------- latogatoszamlalo (GoatCounter, suti nelkul; csak ha a config.js-ben van kod) ---------- */
const count = name => { try { window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {} };
if (C.counter) {
  $('#privOff').hidden = true; $('#privOn').hidden = false;
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${encodeURIComponent(C.counter)}.goatcounter.com/count`;
  document.head.append(s);
}

/* ---------- letoltes + tamogatas ---------- */
const local = /^(localhost|127\.|\[::1\])/.test(location.host) || location.protocol === 'file:';
const dlg = $('#thanks');
const isMac = /Mac/.test(navigator.platform) && !(navigator.maxTouchPoints > 1), isWin = /Win/.test(navigator.platform);
$$('.dl').forEach(a => {
  const os = a.dataset.os;
  a.href = (local ? 'downloads/' : C.base) + C.files[os];
  a.setAttribute('download', '');
  if ((isWin && os === 'win') || (isMac && os === 'arm')) a.classList.add('mine');
  a.addEventListener('click', () => {
    count('letoltes-' + os);
    $('#againLink').href = a.href;
    $('#tySteps').innerHTML = $(os === 'win' ? '#winSteps' : '#macSteps').innerHTML;
    if (dlg.showModal) { dlg.showModal(); dlg.scrollTop = 0; }
  });
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
$$('.coffee').forEach(a => {
  if (C.coffee) { a.href = 'https://buymeacoffee.com/' + encodeURIComponent(C.coffee); a.addEventListener('click', () => count('kave')); }
  else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.nextElementSibling.hidden = false; }
});
$('#ver').textContent = C.version;

/* ---------- nyelv, szinvilag, menu ---------- */
function text() {
  root.lang = lang;
  $$('[data-i]').forEach(e => e.innerHTML = tr(e.dataset.i));
  $$('[data-i-alt]').forEach(e => e.alt = tr(e.dataset.iAlt));
  $$('[data-i-label]').forEach(e => e.setAttribute('aria-label', tr(e.dataset.iLabel)));
  document.title = lang === 'en' ? 'Szaby Keys: reggae and dub instrument' : 'Szaby Keys: reggae és dub hangszer';
  const L = $('#lang'); L.textContent = lang === 'en' ? 'HU' : 'EN'; L.lang = lang === 'en' ? 'hu' : 'en';
  L.setAttribute('aria-label', lang === 'en' ? 'Váltás magyarra' : 'Switch to English');
  show(); label(); skinLabel();
}
const skinLabel = () => $('#skinTxt').textContent = tr(day() ? 'night' : 'day');
function skin() {
  skinLabel();
  $$('.shot').forEach(e => { const k = img(e.dataset.shot); e.srcset = `${k}-s.webp 1028w, ${k}.webp 2056w`; e.src = k + '.webp'; });
  show();
}
$('#lang').onclick = () => { lang = lang === 'en' ? 'hu' : 'en'; save('szaby-lang', lang); text(); };
$('#skin').onclick = () => { root.dataset.skin = day() ? 'night' : 'day'; save('szaby-skin', root.dataset.skin); skin(); };
const nav = $('#nav'), bg = $('#burger');
const menu = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); };
bg.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = () => menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const io = new IntersectionObserver(es => es.forEach(e => { const a = $(`nav a[href="#${e.target.id}"]`); if (a) a.classList.toggle('on', e.isIntersecting); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => io.observe(s));

text(); if (day()) skin(); tick();
if (/Android|iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) $('#phone').hidden = false;
requestAnimationFrame(() => { const b = rail.children[cur]; rail.scrollLeft = b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2; });
})();
