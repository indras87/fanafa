/* Gerak halaman Fanafa. Semua gerak berasal dari kain, benang, atau cuaca.
   Butuh gsap, ScrollTrigger, dan SplitText. Kalau gagal dimuat, halaman tetap terbaca lengkap. */
(() => {
if (!window.gsap || !window.ScrollTrigger || !window.SplitText) return;
gsap.registerPlugin(ScrollTrigger, SplitText);
const $ = id => document.getElementById(id), $$ = (q, r = document) => [...r.querySelectorAll(q)], html = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)'), TAU = Math.PI * 2;
const acak = (a, b) => a + Math.random() * (b - a), jepit = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), baur = (a, b, k) => a + (b - a) * k;
let jeda = false, T = 0, laju = 0;                         // T = jam gerak (ms), laju = kecepatan scroll yang dihaluskan
const LANGKAH = k => Math.round((1 - (1 - k) ** 4) * 8) / 8;     // tebal huruf berubah bertingkat: tiap tingkat = satu bentuk font baru, dan terlalu banyak membuat huruf lain rusak
const diam = () => jeda || calm.matches;

/* ---------- satu detak untuk semua. Fungsi hanya jalan saat elemennya terlihat */
const tugas = [];
const mata = new IntersectionObserver(es => es.forEach(e => tugas.forEach(t => { if (t.el === e.target) { t.on = e.isIntersecting; t.kotor = true; } })), { rootMargin: '60px' });
const hidup = (el, fn) => { const t = { el, fn, on: false, kotor: true }; tugas.push(t); mata.observe(el); return t; };
const kotorkan = () => tugas.forEach(t => { t.kotor = true; });
let yLalu = scrollY;
gsap.ticker.add((_, dms) => {
  const dt = Math.min(50, dms); laju += ((scrollY - yLalu) / Math.max(1, dt) - laju) * .12; yLalu = scrollY;
  if (!diam()) T += dt;
  for (const t of tugas) if (t.on && (!diam() || t.kotor)) { t.kotor = false; t.fn(diam() ? 0 : dt, T); }
});
const kanvas = (c, tajam = 1.5) => {
  const o = { c, x: c.getContext('2d'), w: 0, h: 0 };
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, tajam); o.w = c.clientWidth; o.h = c.clientHeight; c.width = o.w * d; c.height = o.h * d; o.x.setTransform(d, 0, 0, d, 0, 0); kotorkan(); }).observe(c);
  return o;
};
const tetikus = { x: -1e4, y: -1e4 };
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  addEventListener('pointermove', e => { tetikus.x = e.clientX; tetikus.y = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { tetikus.x = tetikus.y = -1e4; });
}

// tetikus pergi: langsung lepas. Jari diangkat: pilihan bertahan 4 detik supaya sempat dibaca
const nanti = {};
const lepas = (nama, e, fn) => { clearTimeout(nanti[nama]); if (e.pointerType === 'mouse') fn(); else nanti[nama] = setTimeout(fn, 4000); };

// bagian yang jauh dari layar: animasi CSS-nya dimatikan, sehingga lapisan grafisnya ikut dilepas
const jauh = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('jauh', !e.isIntersecting)), { rootMargin: '200px' });
$$('#film,#tentang,#jaket,.kepala,.model,.bahan,.tebal,#cocok,.ukur-kaos,.rawat,.tanya,#kontak').forEach(e => jauh.observe(e));

/* ---------- cuaca: partikel kecil yang dipakai bersama oleh kalender, galeri, pemilih, dan kontak */
const kapas = document.createElement('canvas'); kapas.width = kapas.height = 128;
{ const k = kapas.getContext('2d'), g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); }
const CUACA = {
  hujan: {
    n: (w, h) => Math.min(170, w * h / 7000), buat: (w, h) => { const z = Math.random() ** 2; return { x: acak(0, 1.15) * w, y: acak(0, 1) * h, z, l: 12 + z * 46, v: .7 + z * 1.3 }; },
    gambar(x, p, dt, w, h, t, a, rgb) { p.y += p.v * dt; p.x -= p.v * dt * .09; if (p.y > h + p.l) { p.y = -p.l; p.x = acak(0, 1.15) * w; } x.globalAlpha = a * (.16 + p.z * .4); x.lineWidth = .8 + p.z * 1.4; x.strokeStyle = `rgb(${rgb})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x + p.l * .09, p.y - p.l); x.stroke(); },
  },
  angin: {
    n: w => Math.min(30, 8 + w / 60), buat: (w, h) => ({ x: acak(-.2, 1.2) * w, y: acak(0, 1) * h, v: acak(.35, 1.15), l: acak(110, 380), f: acak(0, TAU), a: acak(.25, .85), t: acak(1, 2.6) }),
    gambar(x, p, dt, w, h, t, a, rgb) {
      p.x += p.v * dt; if (p.x - p.l > w) { p.x = -acak(0, 240); p.y = acak(0, 1) * h; }
      const y = p.y + Math.sin(t * .0011 + p.f) * 16, k = Math.sin(t * .0016 + p.f) * 20, g = x.createLinearGradient(p.x - p.l, 0, p.x, 0);
      g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(.75, `rgba(${rgb},${p.a * a})`); g.addColorStop(1, `rgba(${rgb},0)`);
      x.globalAlpha = 1; x.strokeStyle = g; x.lineWidth = p.t; x.beginPath(); x.moveTo(p.x - p.l, y); x.bezierCurveTo(p.x - p.l * .66, y - k, p.x - p.l * .33, y + k, p.x, y); x.stroke();
    },
  },
  bulu: {
    n: w => Math.min(34, 12 + w / 60), buat: (w, h) => ({ x: acak(0, 1) * w, y: acak(-.1, 1) * h, v: acak(.025, .075), s: acak(7, 21), f: acak(0, TAU), r: acak(-.5, .5), a: acak(.55, 1) }),
    gambar(x, p, dt, w, h, t, a, rgb) {
      p.y += p.v * dt; if (p.y > h + 30) { p.y = -30; p.x = acak(0, 1) * w; }
      const s = p.s; x.save(); x.translate(p.x + Math.sin(t * .0008 + p.f) * 34, p.y); x.rotate(Math.sin(t * .001 + p.f) * .9 + p.r); x.globalAlpha = p.a * a;
      x.fillStyle = `rgb(${rgb})`; x.beginPath(); x.moveTo(-s, 0); x.quadraticCurveTo(-s * .2, -s * .62, s, -s * .16); x.quadraticCurveTo(s * .1, s * .46, -s, 0); x.fill();
      x.strokeStyle = 'rgba(20,32,31,.28)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-s * 1.35, s * .12); x.quadraticCurveTo(-s * .1, -s * .16, s * .8, -s * .12); x.stroke(); x.restore();
    },
  },
  salju: {
    n: w => Math.min(80, 20 + w / 18), buat: (w, h) => ({ x: acak(0, 1) * w, y: acak(0, 1) * h, v: acak(.02, .07), s: acak(1, 3.4), f: acak(0, TAU), a: acak(.25, .8) }),
    gambar(x, p, dt, w, h, t, a, rgb) { p.y += p.v * dt; if (p.y > h + 5) p.y = -5; x.globalAlpha = p.a * a; x.fillStyle = `rgb(${rgb})`; x.beginPath(); x.arc(p.x + Math.sin(t * .0007 + p.f) * 28, p.y, p.s, 0, TAU); x.fill(); },
  },
  lampu: {
    n: w => Math.min(26, 10 + w / 90), buat: (w, h) => ({ x: acak(0, 1) * w, y: acak(0, 1) * h, v: acak(.006, .022), s: acak(8, 46), f: acak(0, TAU), c: Math.random() }),
    gambar(x, p, dt, w, h, t, a, rgb) {
      p.y -= p.v * dt; if (p.y < -60) { p.y = h + 60; p.x = acak(0, 1) * w; }
      const k = .55 + .45 * Math.sin(t * .0013 + p.f), c = p.c < .5 ? '245,195,36' : p.c < .8 ? '255,255,255' : '226,110,70';
      x.fillStyle = x.strokeStyle = `rgb(${c})`; x.globalAlpha = a * .2 * k; x.beginPath(); x.arc(p.x, p.y, p.s, 0, TAU); x.fill(); x.globalAlpha = a * .5 * k; x.lineWidth = 1.5; x.stroke();
    },
  },
  jejak: {
    n: () => 5, buat: (w, h) => ({ x: acak(-.4, 1.2) * w, y: acak(.08, .92) * h, v: acak(.07, .15), l: acak(260, 620), m: acak(-.16, -.05) }),
    gambar(x, p, dt, w, h, t, a, rgb) {
      p.x += p.v * dt; if (p.x - p.l > w) { p.x = -acak(20, 300); p.y = acak(.15, 1) * h; }
      const y = q => p.y + (q - w * .3) * p.m, x0 = p.x - p.l, g = x.createLinearGradient(x0, 0, p.x, 0); g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(1, `rgba(${rgb},${.75 * a})`);
      x.globalAlpha = 1; x.fillStyle = g; x.beginPath(); x.moveTo(p.x, y(p.x)); x.lineTo(x0, y(x0) - 9); x.lineTo(x0, y(x0) + 9); x.fill();
      x.globalAlpha = a; x.fillStyle = `rgb(${rgb})`; x.save(); x.translate(p.x, y(p.x)); x.rotate(Math.atan(p.m)); x.beginPath(); x.moveTo(17, 0); x.lineTo(-4, -8); x.lineTo(0, 0); x.lineTo(-4, 8); x.fill(); x.restore();
    },
  },
  matahari: {
    n: () => 1, buat: () => ({}),
    gambar(x, p, dt, w, h, t, a) {
      const cx = w * .86, cy = h * .06, R = Math.hypot(w, h), g = x.createRadialGradient(cx, cy, 0, cx, cy, R * .8); g.addColorStop(0, 'rgba(255,214,84,.62)'); g.addColorStop(1, 'rgba(255,214,84,0)');
      x.globalAlpha = a; x.fillStyle = g; x.beginPath(); for (let i = 0; i < 14; i++) { const b = i / 14 * TAU + t * .00007, d = .1 + .045 * Math.sin(t * .0009 + i * 1.7); x.moveTo(cx, cy); x.arc(cx, cy, R, b, b + d * 2); } x.fill();
      x.beginPath(); x.arc(cx, cy, Math.min(w, h) * (.13 + .006 * Math.sin(t * .0014)), 0, TAU); x.fillStyle = 'rgb(245,195,36)'; x.fill();
    },
  },
  kabut: {
    n: () => 9, buat: (w, h) => ({ x: acak(-.2, 1.1) * w, y: acak(.15, 1.05) * h, v: acak(.012, .04), s: acak(.45, 1.1) * w, a: acak(.35, .8) }),
    gambar(x, p, dt, w, h, t, a) { p.x += p.v * dt; if (p.x - p.s / 2 > w) p.x = -p.s / 2; x.globalAlpha = p.a * a; x.drawImage(kapas, p.x - p.s / 2, p.y - p.s * .16, p.s, p.s * .32); },
  },
};
function cuaca(o, simpan, nama, dt, t, a, rgb = '255,255,255', geser = 0) {
  if (a <= .01 || !o.w) return;
  const m = CUACA[nama], { x, w, h } = o; let s = simpan[nama];
  if (!s || s.w !== w || s.h !== h) { s = simpan[nama] = { w, h, p: Array.from({ length: Math.round(m.n(w, h)) }, () => m.buat(w, h)) }; }
  x.save(); if (geser) { x.translate(geser, 0); x.beginPath(); x.rect(0, 0, w, h); x.clip(); } x.lineCap = 'round';
  for (const p of s.p) m.gambar(x, p, dt, w, h, t, a, rgb);
  x.restore();
}

/* ---------- huruf seperti kain: berayun sendiri, dan berubah tebal saat disentuh kursor */
function pecah(el) {
  const t = el.textContent; if (!el.closest('[aria-hidden]')) el.setAttribute('aria-label', t);
  el.innerHTML = [...t].map(c => `<span class="hr" aria-hidden="true">${c}</span>`).join(''); return [...el.children];
}
function lunak(grup, asal, dekat) {                        // grup = salinan kata yang bergerak bersama
  const n = grup[0].length, k = new Float32Array(n), lama = new Int16Array(n).fill(-1);
  return aktif => {
    const kotak = grup[0][0].parentElement.getBoundingClientRect(), di = aktif && tetikus.y > kotak.top - 30 && tetikus.y < kotak.bottom + 30, R = Math.max(70, kotak.height * .75);
    for (let i = 0; i < n; i++) {
      let tuju = 0; if (di) { const b = grup[0][i].getBoundingClientRect(), d = (tetikus.x - b.left - b.width / 2) / R; tuju = Math.exp(-d * d); }
      k[i] += (tuju - k[i]) * (tuju > k[i] ? .22 : .07);
      const q = Math.round(k[i] * 10); if (q === lama[i]) continue; lama[i] = q;
      const v = q ? `"wdth" ${baur(asal[0], dekat[0], q / 10).toFixed(0)},"wght" ${baur(asal[1], dekat[1], q / 10).toFixed(0)}` : ''; for (const g of grup) g[i].style.fontVariationSettings = v;
    }
  };
}

/* ---------- 1. tentang: hujan turun di bulan hujan, matahari menyeberangi bulan kemarau */
function kalender() {
  const ol = $('tahun'), li = [...ol.children], o = kanvas($('cuacaTahun')), tetes = {}, kini = $('kini').textContent, NAMA = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  let pilih = -1, maju = 0;
  const kering = m => m > 2 && m < 9, deras = li.map(() => 1);
  li.forEach((el, m) => el.addEventListener('pointerenter', () => { clearTimeout(nanti.bulan); pilih = m; $('kini').textContent = `${NAMA[m]}, musim ${kering(m) ? 'kemarau. Pakai kaos.' : 'hujan. Pakai jaket.'}`; }));
  ol.addEventListener('pointerleave', e => lepas('bulan', e, () => { pilih = -1; $('kini').textContent = kini; }));
  hidup(ol, (dt, t) => {
    const { x, w, h } = o; if (!w) return; x.clearRect(0, 0, w, h);
    const kotak = li.map(el => { const naik = el.matches(':hover') ? -12 : 0; return [el.offsetLeft, el.offsetTop + 28 + naik, el.offsetWidth, el.offsetHeight]; });
    x.save(); x.beginPath(); kotak.forEach((k, m) => { if (!kering(m)) x.rect(...k); }); x.clip();
    kotak.forEach((k, m) => { if (kering(m)) return; deras[m] += ((pilih === m ? 2.6 : 1) - deras[m]) * .08; const s = tetes[m] ||= Array.from({ length: 16 }, () => ({ u: Math.random(), y: Math.random(), z: Math.random(), p: 0 }));
      s.forEach((p, i) => {
        if (i > 6 * deras[m]) return; p.y += dt * (.0011 + p.z * .0014) * (.8 + deras[m] * .35); if (p.y > 1) { p.y = -.15; p.p = 1; p.pu = p.u; p.u = Math.random(); }
        const X = k[0] + p.u * k[2], Y = k[1] + p.y * k[3]; x.globalAlpha = .3 + p.z * .45; x.strokeStyle = '#fff'; x.lineWidth = 1.2 + p.z; x.lineCap = 'round'; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 2, Y - 14 - p.z * 16); x.stroke();
        if (p.p > 0) { p.p -= dt / 380; x.globalAlpha = Math.max(0, p.p) * .8; x.beginPath(); x.ellipse(k[0] + p.pu * k[2], k[1] + k[3] - 3, (1 - p.p) * 13, (1 - p.p) * 4, 0, 0, TAU); x.stroke(); }
      }); });
    x.restore();
    // matahari berjalan April ke September, atau datang ke bulan yang ditunjuk
    if (!diam()) maju = pilih > 2 && pilih < 9 ? baur(maju, (pilih - 2.5) / 6, .09) : (maju + dt / 17000) % 1.12; else maju ||= .4;
    const isi = kotak.map((k, m) => [k, m]).filter(([, m]) => kering(m)), lebar = isi.reduce((a, [k]) => a + k[2], 0), r = Math.min(isi[0][0][2] * .34, 46); let lewat = 0;
    x.save(); x.beginPath(); isi.forEach(([k]) => x.rect(...k)); x.clip();
    for (const [k] of isi) { const px = (maju - .06) * lebar - lewat; lewat += k[2]; if (px < -k[2] * 2 || px > k[2] * 3) continue; if (px < 0 || px >= k[2]) continue;
      const cx = k[0] + px, cy = k[1] + k[3] * (.86 - .34 * Math.sin(jepit(maju - .06) * Math.PI)); x.globalAlpha = .5; x.strokeStyle = '#a3452a'; x.lineWidth = 3; x.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const b = i / 12 * TAU + t * .0004, a1 = r * 1.28, a2 = r * (1.52 + .12 * Math.sin(t * .003 + i * 2)); x.beginPath(); x.moveTo(cx + Math.cos(b) * a1, cy + Math.sin(b) * a1); x.lineTo(cx + Math.cos(b) * a2, cy + Math.sin(b) * a2); x.stroke(); }
      x.globalAlpha = 1; x.fillStyle = '#a3452a'; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); }
    x.restore();
  });
  if (!calm.matches) {
    const st = { trigger: ol, start: 'top 88%', once: true };
    gsap.from(li, { scaleY: 0, transformOrigin: '50% 100%', duration: 1, ease: 'expo.out', stagger: { each: .055, from: new Date().getMonth() }, clearProps: 'transform', scrollTrigger: st });
    gsap.from(o.c, { opacity: 0, duration: .8, delay: .7, scrollTrigger: st });
  }
}

/* ---------- 2. galeri: tiap jaket punya cuaca dan cara bergeraknya sendiri */
function galeri() {
  const geser = document.querySelector('.geser'), o = kanvas($('cuacaJaket'), 1.25), simpan = {}, lembar = $$('.lembar');
  const SUASANA = { windbreaker: ['angin'], bomber: ['jejak'], varsity: ['lampu'], parka: ['hujan', '38,53,43'], puffer: ['bulu'] };
  const AYUN = {                                           // huruf bergerak seperti bahan jaketnya
    windbreaker: (i, t) => { const g = Math.max(0, Math.sin(t * .0017 - i * .42)) ** 3; return `translateX(${g * .035}em) skewX(${-g * 15}deg)`; },
    denim: (i, t, n) => { const g = Math.max(0, 1 - Math.abs((t * .0032 % (n + 3)) - i) * 1.4); return `translateY(${-g * .075}em)`; },
    bomber: (i, t) => `translateY(${Math.sin(t * .0011 - i * .5) * .03}em) rotate(${Math.sin(t * .0011 - i * .5 + 1) * 1.7}deg)`,
    varsity: (i, t) => `translateY(${-(Math.max(0, Math.sin(t * .0022 - i * .55)) ** 6) * .13}em)`,
    parka: (i, t) => `rotate(${Math.sin(t * .0008 - i * .35) * 1.5}deg)`,
    puffer: (i, t) => { const g = Math.sin(t * .0016 - i * .5); return `scale(${1 + g * .035},${1 + g * .06})`; },
  };
  const isi = lembar.map(l => { const A = pecah(l.querySelector('h3.nama')), B = pecah(l.querySelector('.foto .nama')), w = +l.dataset.wght; return { l, A, B, foto: l.querySelector('.foto'), img: l.querySelector('img'), teks: $$('.asal,dl', l), sentuh: lunak([A, B], [150, w], w < 640 ? [150, 900] : [118, 260]), px: 0, py: 0 }; });
  let kiniOn = -1; const simpanTopeng = new Map();
  function topeng(e) {                                     // kabur dihitung sekali per ukuran teks, bukan tiap frame
    const W = e.offsetWidth + 48, H = e.offsetHeight + 48; let c = simpanTopeng.get(e); if (c && c.width === W && c.height === H) return c;
    c = document.createElement('canvas'); c.width = W; c.height = H; const k = c.getContext('2d'); k.filter = 'blur(9px)'; k.fillRect(16, 16, W - 32, H - 32); simpanTopeng.set(e, c); return c;
  }
  hidup(geser, (dt, t) => {
    const { x, w, h } = o, gx = window.fanafa ? window.fanafa.gx : 0; if (!w) return; x.clearRect(0, 0, w, h);
    const on = Math.round(gx); if (on !== kiniOn) { kiniOn = on; lembar.forEach((l, n) => l.classList.toggle('aktif', n === on)); }
    isi.forEach((j, n) => {
      const d = calm.matches ? 9 : n - gx, a = jepit(1.15 - Math.abs(d) * 1.6); if (a <= 0) return; const id = j.l.id;
      if (SUASANA[id]) cuaca(o, simpan, SUASANA[id][0], dt, t, a, SUASANA[id][1], d * w); else jahitFoto(x, j.foto, geser, t, a);
      x.save(); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1; for (const e of j.teks) x.drawImage(topeng(e), e.offsetLeft - 24 + d * w, e.offsetTop - 24); x.restore();   // teks bacaan tetap bersih
      if (!diam()) j.A.forEach((e, i) => { e.style.transform = j.B[i].style.transform = AYUN[id](i, t, j.A.length); });
      j.sentuh(Math.abs(d) < .3);
      const b = geser.getBoundingClientRect(), mx = Math.abs(d) < .3 && tetikus.y > b.top && tetikus.y < b.bottom ? tetikus.x / w - .5 : 0, my = mx ? tetikus.y / h - .5 : 0;
      j.px += (mx - j.px) * .06; j.py += (my - j.py) * .06; const s = diam() ? 0 : t;
      j.img.style.transform = `translate(${-j.px * 5 + Math.sin(s * .0006) * .7}%,${-j.py * 4 + Math.cos(s * .0005) * .6}%) rotate(${Math.sin(s * .0009) * (id === 'windbreaker' ? .9 : .3)}deg)`;
    });
  });
  function jahitFoto(x, foto, induk, t, a) {               // denim: jahitan ganda oranye yang terus berjalan di tepi foto
    const f = foto.getBoundingClientRect(), b = induk.getBoundingClientRect(), X = f.left - b.left, Y = f.top - b.top; x.save(); x.globalAlpha = a; x.strokeStyle = '#d98a35'; x.lineWidth = 3.2; x.lineCap = 'round'; x.setLineDash([13, 10]); x.lineDashOffset = -t * .028;
    for (const s of [16, 27]) x.strokeRect(X + s, Y + s, f.width - 2 * s, f.height - 2 * s);
    x.setLineDash([]); const W = f.width - 32, H = f.height - 32, P = 2 * (W + H); let p = (t * .13) % P, q, r, sdt;
    if (p < W) [q, r, sdt] = [p, 0, 0]; else if ((p -= W) < H) [q, r, sdt] = [W, p, 90]; else if ((p -= H) < W) [q, r, sdt] = [W - p, H, 180]; else [q, r, sdt] = [0, H - (p - W), 270];
    x.translate(X + 16 + q, Y + 16 + r); x.rotate(sdt * Math.PI / 180); x.lineWidth = 4.5; x.strokeStyle = '#f4f6f4'; x.beginPath(); x.moveTo(-6, 0); x.lineTo(46, 0); x.stroke(); x.lineWidth = 1.6; x.strokeStyle = '#42555a'; x.beginPath(); x.moveTo(-2, 0); x.lineTo(7, 0); x.stroke(); x.restore();
  }
}

/* ---------- 3. model: jahitan menelusuri kerah satu per satu, atau langsung saat disentuh kursor */
function model() {
  const ul = document.querySelector('.model ul'), li = [...ul.children], buka = li.map(l => l.querySelector('.buka')); let kini = -1, tahan = false, lama = 0;
  if (calm.matches) { buka.forEach(b => { b.style.strokeDashoffset = 0; }); return; }
  function nyala(n) {
    if (n === kini) return; const l = kini; kini = n; lama = 0;
    if (l >= 0) { li[l].classList.remove('aktif'); gsap.to(buka[l], { strokeDashoffset: -1.02, duration: .9, delay: tahan ? 0 : 2.6, ease: 'power2.inOut', overwrite: true }); }
    li[n].classList.add('aktif'); gsap.fromTo(buka[n], { strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut', overwrite: true });
  }
  li.forEach((l, n) => { l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { tahan = true; nyala(n); } }); l.addEventListener('pointerleave', () => { tahan = false; lama = 0; }); l.addEventListener('click', () => nyala(n)); });
  hidup(ul, dt => { if (tahan) return; lama += dt; if (kini < 0 || lama > 2400) { let n = kini; for (let i = 0; i < li.length; i++) { n = (n + 1) % li.length; const b = li[n].getBoundingClientRect(); if (b.bottom > 140 && b.top < innerHeight - 160) break; } nyala(n); } });
  gsap.from($$('.bingkai', ul), { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.out', stagger: .09, clearProps: 'clipPath', scrollTrigger: { trigger: ul, start: 'top 82%', once: true } });
}

/* ---------- 4. bahan: enam foto kain digelombangkan di WebGL. Kursor menekan kainnya */
function kain() {
  const c = $('kain'), rak = $('helaian'), helai = $$('.helai', rak); if (calm.matches) return;
  const gl = c.getContext('webgl2', { antialias: false, premultipliedAlpha: true }); if (!gl) return;
  const buat = (j, src) => { const s = gl.createShader(j); gl.shaderSource(s, src); gl.compileShader(s); return s; }, pr = gl.createProgram();
  gl.attachShader(pr, buat(gl.VERTEX_SHADER, `#version 300 es
in vec2 a; uniform vec4 r; uniform vec2 k; out vec2 p; void main(){ p=a*r.zw; vec2 q=(r.xy+p)/k; gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0,1); }`));
  gl.attachShader(pr, buat(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float; in vec2 p; out vec4 o; uniform sampler2D f; uniform vec4 r; uniform vec2 g; uniform float T,b,A; uniform vec3 m;
float H(vec2 q){ q.y+=26.*sin(q.x*.0062+b*2.); vec2 d=q-m.xy;
  return sin(q.x*.0105+q.y*.0052+T+b*2.1)*.55+sin(q.x*.021-q.y*.0088-T*1.27+b)*.26+sin(q.y*.0165+q.x*.004+T*.71+b*4.)*.3-m.z*1.15*exp(-dot(d,d)/14000.); }
void main(){ float h=H(p); vec2 d=vec2(H(p+vec2(2,0))-h,H(p+vec2(0,2))-h)*.5; vec2 q=p-d*A*1150.;
  vec2 s=r.zw; float k=max(s.x/g.x,s.y/g.y)*1.08; vec2 u=(q-s*.5)/k/g+.5; vec3 w=texture(f,u).rgb;
  float l=dot(normalize(vec3(-d*78.*A,1.)),normalize(vec3(-.55,-.6,.82))); w*=clamp(1.+(l-.7098)*1.25,.66,1.34); o=vec4(w,1); }`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('kain:', gl.getProgramInfoLog(pr)); return; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['r', 'k', 'g', 'T', 'b', 'A', 'm'].map(n => [n, gl.getUniformLocation(pr, n)])); let tek = null, jam = 0, w = 0, h = 0;
  const m = helai.map(() => ({ x: 0, y: 0, z: 0 }));
  new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 1.5); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; kotorkan(); }).observe(c);
  async function muat() {
    tek = []; try {
      const hasil = await Promise.all(helai.map(async e => { const i = e.querySelector('img'); i.loading = 'eager'; await i.decode(); return i; }));
      tek = hasil.map(i => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT); return { t, g: [i.naturalWidth, i.naturalHeight] }; });
      gambar(0); rak.parentElement.classList.add('kain-siap');
    } catch (e) { tek = null; console.warn('kain memakai foto biasa:', e.message); }   // foto latar CSS tetap tampil
  }
  function gambar(dt) {
    if (!tek || !tek.length || !w) return; jam += dt * (.00105 + Math.min(.004, Math.abs(laju) * .0016)); gl.viewport(0, 0, c.width, c.height); gl.uniform2f(U.k, w, h); gl.uniform1f(U.T, jam); const b = c.getBoundingClientRect();
    helai.forEach((e, i) => {
      const X = e.offsetLeft, Y = e.offsetTop, W = e.offsetWidth, H = e.offsetHeight, q = m[i], mx = tetikus.x - b.left - X, my = tetikus.y - b.top - Y, di = mx > 0 && my > 0 && mx < W && my < H;
      if (di) { q.x += (mx - q.x) * (q.z < .05 ? 1 : .16); q.y += (my - q.y) * (q.z < .05 ? 1 : .16); } q.z += ((di ? 1 : 0) - q.z) * .07;
      gl.bindTexture(gl.TEXTURE_2D, tek[i].t); gl.uniform4f(U.r, X, Y, W + .5, H + .5); gl.uniform2f(U.g, ...tek[i].g); gl.uniform1f(U.b, i * 1.7); gl.uniform1f(U.A, H < 100 ? .75 : 1); gl.uniform3f(U.m, q.x, q.y, q.z); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
  }
  hidup(rak, dt => { if (!tek) muat(); gambar(dt); });
  c.addEventListener('webglcontextlost', () => rak.parentElement.classList.remove('kain-siap'));
}

/* ---------- 5. nomor benang: kaca pembesar melayang di atas tumpukan kaos. Rajutannya menebal atau menipis */
function lup() {
  const o = kanvas($('lup')), kotak = o.c.parentElement, BESAR = { 20: 1.75, 24: 1.3, 30: .85 }, L = { u: BESAR[20], x: .62, y: .42 };
  const foto = new Image(); foto.onload = kotorkan; let bingkai = null;
  const t0 = hidup(kotak, (dt, t) => {
    const { x, w, h } = o; if (!foto.src) foto.src = 'assets/foto/rajut.webp'; if (!w || !foto.naturalWidth) return; x.clearRect(0, 0, w, h);
    const R = Math.min(w, h) * .29, b = o.c.getBoundingClientRect(), mx = (tetikus.x - b.left) / w, my = (tetikus.y - b.top) / h, di = mx > 0 && mx < 1 && my > 0 && my < 1;
    const tx = di ? mx : .56 + Math.sin(t * .00042) * .14, ty = di ? my : .5 + Math.sin(t * .00061 + 1) * .13, e = dt ? (di ? .14 : .035) : 0; L.x += (tx - L.x) * e; L.y += (ty - L.y) * e;
    const cx = L.x * w, cy = L.y * h, W0 = foto.naturalWidth, H0 = foto.naturalHeight, nafas = 1 + Math.sin(t * .0012) * .045, s = Math.max(L.u * jepit(R / 207, .5, 1.5), R * 2.4 / H0);   // kain ditarik lalu kembali
    if (!bingkai || bingkai.R !== R) { const S = Math.ceil(R * 2 + 130), c = document.createElement('canvas'); c.width = c.height = Math.round(S * 1.5); const k = c.getContext('2d'); k.scale(1.5, 1.5); k.shadowColor = 'rgba(20,32,31,.45)'; k.shadowBlur = 50; k.shadowOffsetY = 21; k.fillStyle = '#fff'; k.beginPath(); k.arc(S / 2, S / 2, R + 9, 0, TAU); k.fill(); bingkai = { R, S, c }; }
    x.drawImage(bingkai.c, cx - bingkai.S / 2, cy - bingkai.S / 2, bingkai.S, bingkai.S);
    x.save(); x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.clip(); x.translate(cx, cy); x.scale(s * nafas, s / nafas); const hv = R * 1.05 / (s * nafas); x.drawImage(foto, -jepit(W0 * (.5 + .22 * Math.sin(t * .00016) + (L.x - .5) * .25), hv, W0 - hv), -H0 * .5); x.restore();
    const g = x.createRadialGradient(cx - R * .35, cy - R * .45, R * .1, cx, cy, R); g.addColorStop(0, 'rgba(255,255,255,.24)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,32,31,.34)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill();
  });
  $('nomor').addEventListener('change', e => { const u = BESAR[e.target.value]; if (diam()) { L.u = u; t0.kotor = true; return; }
    gsap.to(L, { u, duration: 1.1, ease: 'elastic.out(1,.55)', overwrite: 'auto' }); gsap.fromTo('#gsm', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .55, ease: 'expo.out', overwrite: true }); });
}

/* ---------- 6. pemilih: latar mengikuti kegiatan, dan dua foto menutup seperti ritsleting */
function pemilih() {
  const o = kanvas($('cuacaHari'), 1.25), simpan = {}, URUT = ['angin', 'salju', 'hujan', 'lampu', 'matahari', 'kabut'], a = URUT.map((_, i) => i ? 0 : 1); let kini = 0;
  hidup(o.c, (dt, t) => { o.x.clearRect(0, 0, o.w, o.h); URUT.forEach((n, i) => { a[i] += ((i === kini ? 1 : 0) - a[i]) * (dt ? .05 : 1); cuaca(o, simpan, n, dt, t, a[i] * (n === 'matahari' ? .4 : n === 'kabut' ? .6 : .8)); }); });
  $('hari').addEventListener('change', e => {
    kini = +e.target.value; if (diam()) { kotorkan(); return; }
    const h = $('hasil').children[kini], [k, n] = h.querySelectorAll('.bk'), garis = gsap.timeline({ defaults: { ease: 'expo.out', overwrite: true } });
    garis.fromTo(k, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, clearProps: 'clipPath' }, 0).fromTo(n, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .8, clearProps: 'clipPath' }, 0)
      .fromTo(h.querySelector('h3'), { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: .8, clearProps: 'all' }, .1).fromTo(h.querySelector('p'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, clearProps: 'all' }, .22);
  });
}

/* ---------- 7. pita ukur berjalan sendiri, dan tertarik saat halaman digulir */
function pita() {
  const o = kanvas($('pita')), cm = 46; let pos = 0;
  hidup(o.c, dt => {
    const { x, w, h } = o; if (!w) return; pos += dt * (.036 + laju * .55); x.clearRect(0, 0, w, h); x.fillStyle = x.strokeStyle = '#14201f'; x.font = '700 21px "Hanken Grotesk",sans-serif'; x.textAlign = 'center'; x.lineCap = 'butt';
    const n0 = Math.floor(pos / cm);
    for (let i = n0; i * cm - pos < w + cm; i++) { const X = i * cm - pos, n = ((i % 150) + 150) % 150 || 150, puluh = n % 10 === 0;
      x.lineWidth = 2.5; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, puluh ? 30 : 22); x.moveTo(X, h); x.lineTo(X, h - (puluh ? 15 : 9)); x.stroke(); x.lineWidth = 1.4; x.beginPath(); for (let j = 1; j < 10; j++) { x.moveTo(X + j * cm / 10, 0); x.lineTo(X + j * cm / 10, j === 5 ? 15 : 8); } x.stroke();
      x.fillStyle = puluh ? '#a3452a' : '#14201f'; x.fillText(n, X + (puluh ? 0 : 0), h - (puluh ? 18 : 15)); }
  });
}

/* ---------- 8. panduan: garis ukur digambar, lalu tandanya meluncur di sepanjang garis */
function ukuran() {
  const peta = document.querySelector('.peta'), induk = document.querySelector('.ukur-kaos'), tanda = $$('.tanda', peta).map((g, i) => { const [a, b, c, d] = g.dataset.p.split(' ').map(Number); return { g, a, b, c, d, dari: [.12, .46, .22][i], ke: [.55, .9, .78][i], f: i * 2.1 }; });
  const taruh = t => tanda.forEach(q => { const k = baur(q.dari, q.ke, .5 + .5 * Math.sin(t * .00085 + q.f)); q.g.setAttribute('transform', `translate(${baur(q.a, q.c, k)} ${baur(q.b, q.d, k)})`); });
  taruh(0); hidup(peta, (dt, t) => taruh(t));
  for (const e of $$('.abc [data-u]', induk).concat($$('.garis', peta))) { e.addEventListener('pointerenter', () => { clearTimeout(nanti.ukur); induk.dataset.u = e.dataset.u; }); e.addEventListener('pointerleave', v => lepas('ukur', v, () => { delete induk.dataset.u; })); }
  if (calm.matches) return;
  gsap.timeline({ scrollTrigger: { trigger: peta, start: 'top 70%', once: true } })
    .from($$('.garis path[pathLength]', peta), { strokeDasharray: '1 1', strokeDashoffset: 1, duration: 1.1, ease: 'power3.inOut', stagger: .22, clearProps: 'strokeDasharray,strokeDashoffset' })
    .from($$('.uj', peta), { opacity: 0, duration: .3, stagger: .22 }, .25).from($$('.tanda circle,.tanda text', peta), { opacity: 0, duration: .4, stagger: .1 }, .5);
}

/* ---------- 9. kontak: cuaca bulan ini, dan nama besar yang bernapas seperti puffer */
function kontak() {
  const o = kanvas($('cuacaKini'), 1.25), simpan = {}, bulan = new Date().getMonth(), nama = bulan > 2 && bulan < 9 ? 'matahari' : 'hujan';
  hidup(o.c, (dt, t) => { o.x.clearRect(0, 0, o.w, o.h); cuaca(o, simpan, nama, dt, t, nama === 'hujan' ? .55 : .4); });
  const el = document.querySelector('.raksasa'), H = pecah(el), sentuh = lunak([H], [150, 900], [92, 200]);
  hidup(el, (dt, t) => { if (!diam()) H.forEach((e, i) => { const g = Math.sin(t * .0015 - i * .6); e.style.transform = `translateY(${-g * .02}em) scale(${1 + g * .02},${1 + g * .055})`; }); sentuh(true); });
}

/* ---------- 10. judul mengembang baris demi baris, dan foto bergeser pelan mengikuti scroll */
function judul() {
  const K = $('kaos').querySelector('h2'), H = pecah(K), sentuh = lunak([H], [112, 300], [116, 780]);
  hidup(K, (dt, t) => { if (!diam()) H.forEach((e, i) => { e.style.transform = `translateY(${Math.sin(t * .0013 - i * .9) * .028}em) rotate(${Math.sin(t * .001 - i * .8) * 1.6}deg)`; }); sentuh(true); });
  if (calm.matches) return;
  for (const el of $$('#tentang h2,.model h3,.bahan h3,.tebal h3,#cocok>h2,#panduan h2,.ukur-kaos h3,.rawat h3,.tanya h3,#kontak h2'))
    SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'brs', autoSplit: true, onSplit: s => gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      .fromTo(s.lines, { yPercent: 118 }, { yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: .1 }, 0)
      .fromTo(s.lines, { fontVariationSettings: '"wdth" 60,"wght" 300' }, { fontVariationSettings: '"wdth" 120,"wght" 800', duration: .7, ease: LANGKAH, stagger: .1 }, 0) });
  gsap.fromTo('.kepala img', { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.kepala', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from($$('.helai span'), { y: 60, opacity: 0, duration: .8, ease: 'expo.out', stagger: .07, clearProps: 'all', scrollTrigger: { trigger: '#helaian', start: 'top 75%', once: true } });
  gsap.from($$('.rawat svg'), { scale: .8, opacity: 0, duration: .7, ease: 'expo.out', stagger: { each: .08, ease: 'power1.out' }, clearProps: 'all', scrollTrigger: { trigger: '.rawat dl', start: 'top 82%', once: true } });
}

/* ---------- tombol henti: menghentikan semua gerak yang berjalan sendiri */
$('henti').addEventListener('click', e => { jeda = !jeda; html.classList.toggle('jeda', jeda); e.currentTarget.textContent = jeda ? 'Jalankan gerak' : 'Hentikan gerak'; kotorkan(); });
calm.addEventListener('change', () => location.reload());

document.fonts.ready.then(() => {
  if (!calm.matches) html.classList.add('gerak');
  for (const f of [kalender, galeri, model, kain, lup, pemilih, pita, ukuran, kontak, judul]) try { f(); } catch (e) { console.error('gerak:', f.name, e); }   // satu bagian gagal, yang lain tetap jalan
  ScrollTrigger.refresh();
});
})();
