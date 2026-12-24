/* A használati útmutató oldala: színvilág, nyelv megjegyzése, tartalomjegyzék, látogatószámláló */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, C = window.SZABY;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
function skin() {
  const day = root.dataset.skin === 'day', t = $('#skinTxt'); t.textContent = day ? t.dataset.night : t.dataset.day;
  $$('.shot').forEach(e => { const k = e.getAttribute('src').replace(/[^/]*$/, '') + e.dataset.shot + (day ? '-day' : ''); e.srcset = `${k}-s.webp 1028w, ${k}.webp 2056w`; e.src = k + '.webp'; });
}
$('#skin').onclick = () => { root.dataset.skin = root.dataset.skin === 'day' ? 'night' : 'day'; save('szaby-skin', root.dataset.skin); skin(); };
$('#lang').onclick = () => save('szaby-lang', $('#lang').lang);
skin();
const io = new IntersectionObserver(es => es.forEach(e => $(`.toc a[href="#${e.target.id}"]`)?.classList.toggle('on', e.isIntersecting)), { rootMargin: '-30% 0px -65% 0px' });
$$('.gbody section[id]').forEach(s => io.observe(s));
if (C.counter) { const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${encodeURIComponent(C.counter)}.goatcounter.com/count`; document.head.append(s); }
})();
