(() => {
if (window.GOING) return;                                    // mar az angol oldalra tartunk
const C = window.SZABY, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, UP = root.dataset.base || '';   // UP: a gyoker az en/ oldalrol nezve
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };

/* ---------- szovegek: a magyar a HTML-ben van, az angol itt ---------- */
const EN = {
  skip: 'Skip to content', n1: 'Video', n2: 'Instruments', n3: 'Dub effects', n4: 'On stage', n5: 'Questions', n6: 'Reviews', n7: 'Guide', menu: 'Menu', dl: 'Download',
  h1: 'The whole reggae band under your fingers.',
  lead: 'Bubble organ, skank keys, roots bass, horns, drums and a full dub desk. A free instrument for Mac and Windows.',
  cta1: 'Download free', cta2: 'Watch the video',
  fine: 'Works in Logic Pro, Ableton Live, Cubase, Reaper and other hosts, or on its own.',
  heroAlt: 'The Szaby Keys window: instrument list, drum pads, dub effects and keyboard',
  vH: 'See what it does', vP: 'Every sound in the video comes from Szaby Keys.',
  rmH: 'Free reggae MIDI pack', rmP: 'Five ready-made grooves, each at its own tempo. Drag them into your music software and build your own song. Everything you hear here is played by Szaby Keys.',
  rm1: 'The classic roots beat: the drum drops on beats two and four, with a melodica on top.', rm2: 'Driving kick and snare, a walking bass line and horns.', rm3: 'A marching kick all the way, heavy bass and dub melodica.', rm4: 'Soft chords, electric piano and saxophone.', rm5: 'A bass line you can sing, piano and horns in two parts.',
  rmF: '16 bars each. Drums, bass, guitar, piano, organ and lead come as separate files, plus eight drum fills. Use them freely in your own music.', rmN: 'Put Szaby Keys on the tracks and play the song from the start of the groove: each track gets the right sound by itself. This needs version 1.3 or newer.', rmD: 'Download the MIDI pack', rmL: 'How is a reggae groove built? A lesson you can hear, part by part',
  kH: 'Play it!', kP: 'These sounds come from the plugin. Start the drum beat, pick an instrument and play along with your mouse, your fingers or the computer keys.',
  kI: 'Instrument on the keyboard', kB: 'Drum beat', kO: 'Octave', kL: 'Lower octave', kU: 'Higher octave', kK: 'Keyboard, playable from the A key to the right',
  kF: 'The plugin has 16 instruments, a full keyboard and the dub effects.', kLoad: 'Loading the sounds…', kErr: 'The sounds could not be loaded. Press a key to try again.',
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
  gAlt: 'Grooves: five reggae grooves, six parts and eight drum fills in place of the pads', gH: 'A band to play along with',
  gP: 'One Drop, Rockers, Steppers, Lovers Rock and Rocksteady: five built-in grooves, each at its own tempo. Switch the six parts on and off, and drag any of them into your song as MIDI.',
  uL: 'Version 1.3 is out: the MIDI pack picks the right sounds by itself',
  uH: 'What is new in 1.3?', uP: 'The free MIDI pack now picks the right sounds by itself, and the Dub filter no longer clicks.', uE: 'What came with 1.2',
  ugH: 'New skank guitar', ugP: 'Made from Szaby’s own guitar playing. Hear it in a Rockers groove, and switch while it runs.', ugS: 'Guitar only', ugB: 'With the band',
  ugT: 'Press any of the 48 chords to hear it. In the plugin one key is enough, and it also recognises the chord you hold.', ugC: 'The 48 chords of the guitar', ugE: 'The sound could not be loaded. Please try again.',
  u5: 'MIDI that picks its own sound', u5d: 'Drag in a groove from the free MIDI pack, put Szaby Keys on the tracks, and each one plays with its own sound. <a href="#midi">MIDI pack</a>',
  u6: 'Dub filter without clicks', u6d: 'No more click on low notes when you turn the filter back to the middle or switch it off.',
  u1: 'Five built-in reggae grooves', u1d: 'One Drop, Rockers, Steppers, Lovers Rock and Rocksteady, with six parts and eight drum fills. <a href="#menetek">See them</a>',
  u2: 'Safer plugin scanning', u2d: 'If an external plugin crashes during the scan, Szaby Keys skips it next time and tells you which one it was.',
  u3: '1.2.1: one drum, one sound', u3d: 'Recorded drums and percussion play the same sound on every hit. Several recordings no longer alternate.',
  u4: '1.2.1: only what you save stays', u4d: 'Picking an instrument brings back its default sound. Your saved sounds and project settings are kept.',
  uN: 'Already using it? Download the new version and install it over the old one. Your old projects sound the same as before.',
  m5: 'Preset search and favourites', m5d: 'Type what you are looking for and star the presets you like. They are there in every project.',
  m6: 'Samples where you want them', m6d: 'On Windows the installer lets you choose another folder or drive for them.',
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
  q5: 'Why is the download so large?', a5: 'It contains recordings of real instruments: pianos, horns, drums, percussion, guitar chords, bass guitar and melodica.',
  rH: 'Reviews', rP: 'Tried it? Tell us how it is. No sign-up, and your rating appears right away.',
  rQ: 'How many stars?', rN: 'Your name (optional)', rT: 'Your review (optional)', rO: 'What do you run it on? (optional)', rO0: 'Rather not say', rS: 'Send',
  rF: 'We do not ask for your email. Your name and review are public. Because of bots, text with links is not accepted.',
  rD: 'Thank you for the rating!', rDp: 'It already counts towards the average.', rM: 'Older reviews',
  privR: 'For reviews we store what you type, the time and the page language, on Cloudflare. To keep bots out, your IP address is turned into a code that changes daily and is deleted after midnight. To have your review removed, say so in a new rating or under the YouTube video.',
  rvEmpty: 'No written reviews yet. Yours could be the first.', rvDown: 'Reviews cannot be loaded right now. Please try again later.', rvAnon: 'Anonymous', rvReply: 'Reply from Szaby G',
  rvBusy: 'Sending…', rvOne: 'rating', rvMany: 'ratings', rvStar: 'stars out of 5',
  e_stars: 'Choose the stars first.', e_link: 'Links are not accepted. Take the link out and send it again.', e_long: 'That is too long: up to 1000 characters for the review, 40 for the name.',
  e_dup: 'Exactly this text has already been posted.', e_limit: 'Too many ratings came from here today. Try again tomorrow.', e_any: 'It could not be sent. Please try again.',
  mAlt: 'Szaby G in sunglasses, on stage behind a keyboard',
  mH: 'Hi, I am Szaby G.', mP1: 'I am a keyboard player, composer and producer, and I have been making reggae in Hungary since 1996. I have played in many Hungarian reggae and ska bands, and I led the band Re-G for 25 years.',
  mP3: 'These days I share those years of experience in the form of a plugin. That is how Szaby Keys was born.',
  mP2: 'Got an idea, or found a bug? Tell me in the reviews, where I can reply to you.', mB: 'Write to Szaby',
  cH: 'Like it? Buy me a coffee.', cP: 'Szaby Keys is made by a reggae musician. Every coffee helps new sounds and fixes happen.', cB: 'Buy me a coffee', cF: 'Buy me a coffee', cS: 'Coffee', soon: 'Support opens soon.',
  credits: 'Samples: Salamander Grand Piano by Alexander Holm (<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, shortened); Versilian Studios, Karoryfer Samples and Adequate Sounds (CC0). Fonts: Bricolage Grotesque, Barlow, DotGothic16 (SIL OFL). Product names are trademarks of their owners.',
  priv: 'This page uses no cookies and does not track you.',
  privC: 'This page uses no cookies. Visits and clicks on the download and support buttons are counted anonymously by <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a>: the referring site, country, browser and screen size.',
  phone: 'You are on a phone. Szaby Keys runs on a computer, so open this page there to download it.', day: 'Day mode', night: 'Night mode',
  close: 'Close', tyH: 'Your download is starting', tyP: 'Szaby Keys is free. If you enjoy it, buy me a coffee: that is what the next sounds are made of.',
  later: 'Not now, just the download', afterH: 'Once it has downloaded', again: 'Nothing happened?', againL: 'Download again', os2t: 'Mac, Intel'
};
const HU = { stop: 'Megállítás', ugE: 'A hang nem töltődött be. Próbáld meg újra.', kLoad: 'Hangok betöltése…', kErr: 'A hangok nem töltődtek be. Nyomj meg egy billentyűt, és újra megpróbálja.', day: 'Nappali', night: 'Éjszakai',
  rvEmpty: 'Még nincs írásos vélemény. A tiéd lehet az első.', rvDown: 'A vélemények most nem tölthetők be. Próbáld meg később.', rvAnon: 'Névtelen', rvReply: 'Szaby G válasza',
  rvBusy: 'Küldés…', rvOne: 'értékelés', rvMany: 'értékelés', rvStar: 'csillag az 5-ből',
  e_stars: 'Előbb válaszd ki a csillagokat.', e_link: 'Linket nem fogadunk el. Vedd ki a szövegből, és küldd el újra.', e_long: 'Túl hosszú: a vélemény legfeljebb 1000, a név 40 karakter lehet.',
  e_dup: 'Pontosan ezt a szöveget már beküldték.', e_limit: 'Innen ma már több értékelés érkezett. Holnap újra lehet.', e_any: 'Nem sikerült elküldeni. Próbáld meg újra.' };
$$('[data-i]').forEach(e => HU[e.dataset.i] ??= e.innerHTML);
$$('[data-i-alt]').forEach(e => HU[e.dataset.iAlt] = e.alt);
$$('[data-i-label]').forEach(e => HU[e.dataset.iLabel] ??= e.getAttribute('aria-label'));
const lang = root.lang === 'en' ? 'en' : 'hu';               // minden nyelvnek kulon oldala van (Tools/build_en.mjs)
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
  ['guitar', 'Skank guitar', 'Skank Guitar', Y, 'Szaby saját gitárjáról felvett skank akkordok. Egy billentyű is elég, de a lefogott akkordot is felismeri.', 'Skank chords recorded from Szaby’s own guitar playing. One key is enough, and it also recognises the chord you hold.'],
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
const img = k => `${UP}img/${k}${day() ? '-day' : ''}`;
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
  audio(); abStop(); window.KEYS?.stop(); $('#promo').pause();
  const src = `audio/${INST[cur][0]}.m4a`;
  if (!au.src.endsWith(src)) au.src = UP + src;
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
  audio(); halt(); window.KEYS?.stop(); $('#promo').pause();
  abLoad ??= Promise.all(['ab-dry', 'ab-dub'].map(f => fetch(`${UP}audio/${f}.m4a`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b))));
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
  const a = new Audio(); a.preload = 'none'; a.src = `${UP}audio/fx-${n.toLowerCase().replace(' ', '-')}.m4a`;
  b.onclick = () => { a.currentTime = 0; a.play().catch(() => {}); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 160); };
  $('#pads').append(b);
});

/* ---------- video: telefonon az allo valtozat; angolul az angol nyelvu ---------- */
const v = $('#promo'), tall = matchMedia('(max-width:700px) and (orientation:portrait)').matches;
$('.screen').classList.toggle('tall', tall);
const film = (tall ? 'tall' : 'wide') + (lang === 'en' ? '-en' : '');
v.poster = `${UP}img/poster-${film}.webp`; v.src = `${UP}media/promo-${film}.mp4`;
v.onplay = () => { halt(); abStop(); window.KEYS?.stop(); };

/* a keys.js (billentyuzet) ezeket hasznalja */
window.SZK = { tr, UP, lang, count: n => count(n), audio: () => (audio(), ctx), quiet: () => { if (playing) halt(); abStop(); if (!v.paused) v.pause(); } };

/* ---------- latogatoszamlalo (GoatCounter, suti nelkul; csak ha a config.js-ben van kod) ---------- */
const count = name => { try { window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {} };
if (C.counter) {
  $('#privOff').hidden = true; $('#privOn').hidden = false;
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  try { const r = sessionStorage.getItem('szaby-ref'); if (r) { window.goatcounter = { referrer: r }; sessionStorage.removeItem('szaby-ref'); } } catch {}
  s.dataset.goatcounter = `https://${encodeURIComponent(C.counter)}.goatcounter.com/count`;
  document.head.append(s);
}

/* ---------- letoltes + tamogatas ---------- */
const local = /^(localhost|127\.|\[::1\])/.test(location.host) || location.protocol === 'file:';
const dlg = $('#thanks');
const isMac = /Mac/.test(navigator.platform) && !(navigator.maxTouchPoints > 1), isWin = /Win/.test(navigator.platform);
$$('.dl').forEach(a => {
  const os = a.dataset.os;
  a.href = (local ? UP + 'downloads/' : C.base) + C.files[os];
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
  else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); if (a.id === 'float') a.hidden = true; else a.nextElementSibling.hidden = false; }
});
/* a lebego gomb eltunik, amikor a nagy kave resz vagy a lablec latszik */
const seen = new Set(), fio = new IntersectionObserver(es => { es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)); $('#float').classList.toggle('away', seen.size > 0); });
[$('.support'), $('footer')].forEach(e => fio.observe(e));
$('#ver').textContent = C.version;

/* ---------- velemenyek (reviews/: Cloudflare Worker); csak ha a config.js-ben van cim ---------- */
const api = local ? 'http://localhost:8787' : C.reviews;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
let rv = null, rvItems = [], chal = null, chalAt = 0, sending = false, rvErr = '';
const starRow = n => { const s = el('span', 'st', '★'.repeat(n) + '☆'.repeat(5 - n)); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `${n} ${tr('rvStar')}`); return s; };
function drawReviews() {
  if (!api) return;
  $$('#stars input').forEach(i => i.setAttribute('aria-label', `${i.value} ${tr('rvStar')}`));
  $('#rvSend').textContent = tr(sending ? 'rvBusy' : 'rS'); $('#rvMsg').textContent = rvErr && tr(rvErr);
  const empty = $('#revEmpty'); empty.hidden = !rv || rvItems.length > 0;
  if (rv) empty.textContent = tr(rv.down ? 'rvDown' : 'rvEmpty');
  $('#score').hidden = !rv?.count; $('#revMore').hidden = !rv?.more;
  if (rv?.count) {
    const a = rv.avg.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    $('#avg').textContent = a; $('#avgSt').textContent = '★★★★★'; $('#avgSt').style.setProperty('--p', rv.avg / 5 * 100 + '%');
    $('#avgSt').setAttribute('aria-label', `${a} ${tr('rvStar')}`); $('#cnt').textContent = `${rv.count} ${tr(rv.count === 1 ? 'rvOne' : 'rvMany')}`;
    $('#bars').replaceChildren(...[5, 4, 3, 2, 1].map(n => { const l = el('li'), i = el('i'); i.style.setProperty('--w', rv.dist[n - 1] / rv.count); l.append(el('span', '', n + ' ★'), i, el('span', '', rv.dist[n - 1])); return l; }));
  }
  const date = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric' });
  $('#revList').replaceChildren(...rvItems.map(x => {
    const l = el('li'), h = el('div', 'who'); h.append(starRow(x.stars), el('b', '', x.name || tr('rvAnon')), el('span', '', [{ mac: 'Mac', win: 'Windows' }[x.os], date.format(x.created)].filter(Boolean).join(', ')));
    const t = el('p', 'say', x.text); t.lang = x.lang; l.append(h, t);
    if (x.reply) { const r = el('div', 'reply'); r.append(el('b', '', tr('rvReply')), el('p', 'say', x.reply)); l.append(r); }
    return l;
  }));
}
const rvGet = async p => { const r = await fetch(api + p); if (!r.ok) throw r.status; return r.json(); };
async function loadReviews(older) {
  try {
    const j = await rvGet('/api/reviews' + (older && rvItems.length ? '?before=' + rvItems.at(-1).id : ''));
    rvItems = older ? rvItems.concat(j.items) : j.items; rv = j;
  } catch { if (!older) { rv = { down: true }; rvItems = []; } }
  drawReviews();
}
/* robotszures: a bongeszo egy kis szamitast vegez a hatterben, amig a latogato ir */
async function solve() {
  const { token, bits } = await rvGet('/api/challenge'), t = new TextEncoder(); chalAt = Date.now();
  for (let n = 0; ; n += 256) {
    const hs = await Promise.all(Array.from({ length: 256 }, (_, i) => crypto.subtle.digest('SHA-256', t.encode(`${token}:${n + i}`))));
    const k = hs.findIndex(b => { const h = new Uint8Array(b); return ((h[0] << 16) | (h[1] << 8) | h[2]) >>> (24 - bits) === 0; });
    if (k >= 0) return { token, nonce: n + k };
  }
}
const prepare = () => { if (!chal || Date.now() - chalAt > 6e6) { chal = solve(); chal.catch(() => chal = null); } return chal; };
if (api) {
  $('#velemenyek').hidden = false; $('nav a[href="#velemenyek"]').hidden = false; $('#privRev').hidden = false;
  if (location.hash === '#velemenyek') addEventListener('load', () => $('#velemenyek').scrollIntoView({ behavior: 'instant' }));
  for (let n = 1; n <= 5; n++) { const l = el('label', '', '★'), i = el('input'); i.type = 'radio'; i.name = 'stars'; i.value = n; l.prepend(i); $('#stars').append(l); }
  $('#rvOs').value = isWin ? 'win' : isMac ? 'mac' : '';
  const form = $('#revForm');
  form.addEventListener('focusin', prepare); form.addEventListener('input', () => { if (rvErr) { rvErr = ''; drawReviews(); } });
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (sending) return;
    const stars = +($('#stars input:checked')?.value || 0);
    if (!stars) { rvErr = 'e_stars'; drawReviews(); $('#stars input').focus(); return; }
    sending = true; rvErr = ''; drawReviews();
    try {
      const c = await prepare(), wait = chalAt + 3500 - Date.now();
      if (wait > 0) await new Promise(r => setTimeout(r, wait));
      const r = await fetch(api + '/api/reviews', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ stars, name: $('#rvName').value, text: $('#rvText').value, os: $('#rvOs').value, lang, website: $('#rvWeb').value, ...c }) });
      const j = await r.json();
      if (j.error) { rvErr = EN['e_' + j.error] ? 'e_' + j.error : 'e_any'; if (['bot', 'expired', 'limit', 'early'].includes(j.error)) chal = null; }
      else { chal = null; form.hidden = true; $('#revDone').hidden = false; $('#revDone').focus(); count('velemeny'); await loadReviews(); }
    } catch { rvErr = 'e_any'; }
    sending = false; drawReviews();
  });
  $('#revMore').onclick = () => loadReviews(true);
  loadReviews();
}

/* ---------- nyelv, szinvilag, menu ---------- */
function text() {
  root.lang = lang;
  $$('[data-i]').forEach(e => e.innerHTML = tr(e.dataset.i));
  $$('[data-i-alt]').forEach(e => e.alt = tr(e.dataset.iAlt));
  $$('[data-i-label]').forEach(e => e.setAttribute('aria-label', tr(e.dataset.iLabel)));
  const L = $('#lang'); L.textContent = lang === 'en' ? 'HU' : 'EN'; L.lang = lang === 'en' ? 'hu' : 'en';
  L.setAttribute('aria-label', lang === 'en' ? 'Váltás magyarra' : 'Switch to English');
  show(); label(); skinLabel(); drawReviews();
}
const skinLabel = () => $('#skinTxt').textContent = tr(day() ? 'night' : 'day');
function skin() {
  skinLabel();
  $$('.shot').forEach(e => { const k = img(e.dataset.shot); e.srcset = `${k}-s.webp 1028w, ${k}.webp 2056w`; e.src = k + '.webp'; });
  show();
}
$('#lang').onclick = () => { const to = lang === 'en' ? 'hu' : 'en'; save('szaby-lang', to); location.href = to === 'en' ? 'en/' : '../?lang=hu'; };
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
