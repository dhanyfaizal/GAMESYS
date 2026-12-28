// Merakit monster dan boss Stage 3 menjadi lembar gambar permainan.
//   node tools/stage3/rakit-musuh.js [nama...]   (tanpa nama = semua; nama:gerak = satu gerakan)
// Sumber: karakter_baru/upgrade/stage3/gerak/*.mp4 (video Vivix) dan serang/*.jpg (lembar 4x2 dari Google Flow).
// Hasil: assets/game/m3_*.webp, tabel S3_MOVES di index.html, dan gambar periksa di gerak/periksa_*.jpg
const fs = require('fs'), path = require('path');
const { execFileSync: X } = require('child_process');
const L = require('../karakter/lib.js'), K = require('../karakter/kunci.js');
const ROOT = path.join(__dirname, '../..').replace(/\\/g, '/');
const SRC = ROOT + '/karakter_baru/upgrade/stage3/', OUT = ROOT + '/assets/game/';
const urut = (a, b, n) => Array.from({ length: n }, (_, i) => Math.round(a + (b - a) * i / (n - 1)));

// tinggi = tinggi badan di layar, drawW = ukuran di createEnemy/boss, rapat = piksel gambar per piksel layar
// gerak: ['v', video, daftar bingkai] | ['putar', video, panjang min, maks, jumlah] | ['f', lembar Flow, urutan gambar, {kiri: gambar yang memakai kaki belakang}]
const M = {
  goblin: { asal: 'kc', tinggi: 118, drawW: 120, rapat: 1.25, gerak: {
    diam: ['v', 'diam', urut(0, 28, 9)], jalan: ['putar', 'jalan', 10, 34, 10], serang: ['f', 'kc_serang_1', [1, 2, 3, 4, 5, 6, 7, 8], { kiri: [6, 7] }],
    terluka: ['v', 'terluka', [10, 12, 14, 17, 20, 24]], kalah: ['v', 'kalah', urut(7, 34, 12)] } },
  prajurit: { asal: 'sd', tinggi: 168, drawW: 168, rapat: 1.2, gerak: {
    diam: ['v', 'diam', urut(0, 28, 9)], jalan: ['putar', 'jalan', 18, 44, 12], serang: ['f', 'sd_serang_1', [1, 2, 3, 4, 5, 6, 7, 8]],
    terluka: ['v', 'terluka', [22, 24, 26, 28, 31]], kalah: ['v', 'kalah', urut(7, 36, 12)] } },
  raksasa: { asal: 'tg', tinggi: 236, drawW: 215, rapat: 1.15, gerak: {
    diam: ['v', 'diam', urut(0, 28, 9)], jalan: ['putar', 'jalan', 20, 48, 12], serang: ['f', 'tg_serang_2', [1, 2, 3, 4, 5, 6, 7, 8], { kiri: [6, 7] }],
    terluka: ['v', 'terluka', [11, 13, 15, 17]], kalah: ['v', 'kalah', [7, 9, 11, 13, 15, 17, 19, 21, 24, 32, 42, 52]] } },
  gagak: { asal: 'tb', tinggi: 150, drawW: 135, rapat: 1.2, terbang: true, gerak: {
    terbang: ['v', 'terbang', [20, 22, 24, 26, 28, 30, 32, 34, 36, 40]], serang: ['f', 'tb_serang_1', [1, 2, 3, 4, 5, 6, 7, 8]],
    terluka: ['f', 'tb_serang_1', [2, 8, 8, 2]], kalah: ['v', 'kalah', urut(8, 31, 9)] } },
  b1: { asal: 'b1', tinggi: 232, drawW: 240, rapat: 1.15, boss: true, gerak: {
    diam: ['v', 'diam', urut(0, 28, 9)], jalan: ['putar', 'jalan', 20, 44, 12], pukul: ['f', 'b1_bawah_1', [1, 5, 4, 6, 7, 8], { kiri: [6, 7] }],
    upper: ['f', 'b1_upper_2', [1, 2, 3, 5, 6, 7, 8]], hantam: ['f', 'b1_hantam_2', [8, 2, 3, 5, 6, 7, 8], { kiri: [6, 7] }],
    rapal: ['v', 'rapal', urut(6, 60, 10)], tembak: ['v', 'tembak', [4, 6, 8, 10, 21, 24, 28, 34, 40, 46]], jatuh: ['v', 'lutut', urut(8, 48, 12)] } },
  b2: { asal: 'b2', tinggi: 282, drawW: 295, rapat: 1.05, boss: true, gerak: {
    diam: ['v', 'diam', urut(0, 28, 9)], jalan: ['putar', 'jalan', 20, 44, 12], pukul: ['f', 'b2_bawah_1', [1, 2, 3, 6, 7, 8], { kiri: [6, 7] }],
    hantam: ['f', 'b2_hantam_1', [1, 2, 3, 4, 5, 6, 7, 8], { kiri: [6, 7] }], merapal: ['v', 'rapal', urut(4, 60, 10)] } },
  b3: { asal: 'b3', tinggi: 360, drawW: 360, rapat: 1, boss: true, gerak: {
    diam: ['v', 'diam', urut(0, 28, 9)], jalan: ['putar', 'jalan', 20, 44, 12], pukul: ['f', 'b3_bawah_1', [1, 2, 3, 6, 7, 8], { kiri: [6, 7] }],
    hantam: ['f', 'b3_hantam_1', [1, 2, 3, 4, 5, 6, 7, 8], { kiri: [6, 7] }], merapal: ['v', 'rapal', urut(4, 60, 10)],
    sinar: ['v', 'sinar', [0, 3, 6, 8, 10, 16, 24]], kalah: ['v', 'kalah', [8, 10, 12, 14, 16, 18, 20, 23, 27, 34, 42]] } }
};

// ---- Lembar Flow: hapus latar magenta, lalu pisahkan 8 sosok berurutan (baris, lalu kolom)
function pisah(file, er = 5) {
  const p = L.baca(file), { w, h, d } = p, N = w * h;
  for (let i = 0; i < N; i++) {
    const c = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]], e = Math.min(c[0], c[2]) - c[1];
    const a = Math.max(0, Math.min(1, (1 - e / 235 - 0.25) / 0.6));
    if (a < 1 && a > 0) [255, 0, 255].forEach((g, k) => { d[i * 4 + k] = Math.max(0, Math.min(255, (c[k] - (1 - a) * g) / a)); });
    const e2 = Math.min(d[i * 4], d[i * 4 + 2]) - d[i * 4 + 1];
    if (e2 > 14) { d[i * 4] -= e2 - 14; d[i * 4 + 2] -= e2 - 14; }
    d[i * 4 + 3] = a * 255;
  }
  const tet = (i) => [i % w ? i - 1 : -1, i % w < w - 1 ? i + 1 : -1, i - w, i + w].filter((j) => j >= 0 && j < N);
  const D = new Int32Array(N).fill(1e9), T = new Int32Array(N);
  let q = [];
  for (let i = 0; i < N; i++) if (d[i * 4 + 3] < 128) { D[i] = 0; q.push(i); }
  for (let z = 0; z < q.length; z++) if (D[q[z]] < er) for (const j of tet(q[z])) if (D[j] > D[q[z]] + 1) { D[j] = D[q[z]] + 1; q.push(j); }
  let inti = [];
  for (let i = 0; i < N; i++) {
    if (T[i] || D[i] < er) continue;
    const id = inti.length + 1, s = [i]; T[i] = id; let sx = 0, sy = 0;
    for (let n = 0; n < s.length; n++) { sx += s[n] % w; sy += s[n] / w | 0; for (const k of tet(s[n])) if (!T[k] && D[k] >= er) { T[k] = id; s.push(k); } }
    inti.push({ id, n: s.length, x: sx / s.length, y: sy / s.length, s });
  }
  const besar = [...inti].sort((a, b) => b.n - a.n).slice(0, 8), sah = new Set(besar.map((b) => b.id));
  const f = [];
  for (let i = 0; i < N; i++) { if (T[i] && !sah.has(T[i])) T[i] = 0; if (T[i]) f.push(i); }
  for (let z = 0; z < f.length; z++) for (const j of tet(f[z])) if (!T[j] && d[j * 4 + 3] > 8) { T[j] = T[f[z]]; f.push(j); }
  // Bagian lepas (mis. ujung bilah yang tipis) ikut sosok terdekat, asal cukup besar dan dekat
  besar.sort((a, b) => a.y - b.y);
  const rapi = [...besar.slice(0, 4).sort((a, b) => a.x - b.x), ...besar.slice(4).sort((a, b) => a.x - b.x)];
  return rapi.map((b) => {
    const o = L.baru(w, h);
    for (let i = 0; i < N; i++) if (T[i] === b.id) for (let m = 0; m < 4; m++) o.d[i * 4 + m] = d[i * 4 + m];
    return o;
  });
}

// Bagian yang bergerak cepat di video terkena sisa warna latar (ungu, biru); dikembalikan ke warna gelap
function bersih(o, m) {
  const d = o.d;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const e = Math.min(d[i], d[i + 2]) - d[i + 1];
    if (e > 6) { d[i] -= e - 6; d[i + 2] -= e - 6; }
    if (m.asal !== 'b3') { const b = d[i + 2] - Math.max(d[i], d[i + 1]); if (b > 14 && d[i + 1] < d[i + 2] * 0.75) d[i + 2] -= b - 14; }
    if (m.terbang && !(d[i + 1] > 120 && d[i + 2] > 120)) { // Bulu besi: buang rona, kecuali tembaga dan mata
      const [r, g, b] = [d[i], d[i + 1], d[i + 2]], tembaga = r > 105 && r - g > 18 && g - b > 8 && g > 55;
      if (!tembaga) { const t = r * 0.3 + g * 0.59 + b * 0.11; for (let k = 0; k < 3; k++) d[i + k] = t + (d[i + k] - t) * 0.3; }
    }
  }
  return o;
}

// Latar Stage 3 gelap: badan dicerahkan dan diberi garis cahaya tipis di tepinya
function terang(o, gamma = 0.74, tepi = [196, 214, 240]) {
  const { w, h, d } = o, A = Buffer.alloc(w * h), G = Array.from({ length: 256 }, (_, v) => { const k = Math.max(0, Math.min(1, (v - 14) / 40)); return Math.round(v + (255 * Math.pow(v / 255, gamma) - v) * k * k * (3 - 2 * k)); }); // Garis tinta hitam tetap hitam
  for (let i = 0; i < w * h; i++) {
    A[i] = d[i * 4 + 3];
    if (!A[i]) continue;
    const m = Math.max(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) || 1, k = G[m] / m; // Warna tetap, hanya terangnya yang naik
    for (let z = 0; z < 3; z++) d[i * 4 + z] = Math.min(255, d[i * 4 + z] * k);
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (A[i] > 250) continue;
    let m = 0;
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) { const X0 = x + u, Y0 = y + v, r = u * u + v * v; if (r < 6 && X0 >= 0 && Y0 >= 0 && X0 < w && Y0 < h) m = Math.max(m, A[Y0 * w + X0] * (r < 2 ? 1 : r < 4 ? 0.8 : 0.4)); }
    if (m < 60) continue;
    const a = A[i] / 255, b = m / 255 * 0.7 * (1 - a), O = a + b; // Garisnya di belakang badan
    for (let z = 0; z < 3; z++) d[i * 4 + z] = (d[i * 4 + z] * a + tepi[z] * b) / O;
    d[i * 4 + 3] = O * 255;
  }
  return o;
}

// ---- Ukur: telapak kaki (kiri, kanan, bawah) dan pusat tembaga untuk gagak
function kaki(o) {
  const [, y0, , y1] = L.kotak(o, 128), t = y1 - (y1 - y0) * 0.07; let a = 1e9, b = -1;
  for (let y = Math.ceil(t); y <= y1; y++) for (let x = 0; x < o.w; x++) if (o.d[(y * o.w + x) * 4 + 3] > 128) { a = Math.min(a, x); b = Math.max(b, x); }
  return { a, b, y: y1, tinggi: y1 - y0 + 1 };
}
function tembaga(o) {
  let sx = 0, sy = 0, n = 0;
  for (let i = 0; i < o.w * o.h; i++) { const [r, g, b, a] = o.d.subarray(i * 4, i * 4 + 4); if (a > 200 && r > 120 && r - b > 45 && r - g > 25 && g > 55) { sx += i % o.w; sy += i / o.w | 0; n++; } }
  return { x: sx / n, y: sy / n };
}
// Putaran langkah: cari awal dan panjang yang ujungnya paling mirip
function putaran(video, min, maks) {
  const w = 160, h = 90, r = X('ffmpeg', ['-v', 'error', '-i', video, '-vf', `scale=${w}:${h}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1e9 });
  const s = w * h * 3, n = r.length / s | 0, beda = (a, b) => { let t = 0; for (let i = 0; i < s; i++) { const v = r[a * s + i] - r[b * s + i]; t += v * v; } return t / s; };
  let best = [1e9];
  for (let l = min; l <= maks; l++) for (let a = 3; a + l + 1 < n; a++) { const v = beda(a, a + l) + beda(a + 1, a + l + 1) + beda(a - 1, a + l - 1); if (v < best[0]) best = [v, a, l]; }
  return best;
}

const pilih = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(M);
if (pilih.length > 1) { // Tiap nama dikerjakan proses sendiri supaya cepat, lalu tabelnya digabung
  Promise.all(pilih.map((p) => new Promise((ok) => require('child_process').execFile('node', [__filename, p], { env: { ...process.env, TABEL: '0' } }, (e, a, b) => { console.log(a + b); ok(); })))).then(() => pasang(Object.assign({}, ...pilih.map((p) => JSON.parse(fs.readFileSync(berkas(p), 'utf8'))))));
} else rakit(pilih[0]);

function berkas(p) { return SRC + 'gerak/tabel_' + p.replace(':', '-') + '.json'; }
function rakit(p) {
  const [nama, hanya] = p.split(':'), tabel = {};
  const m = M[nama], vid = (v) => `${SRC}gerak/${m.asal}_${v}.mp4`;
  const acuan = K.frames(vid(m.terbang ? 'terbang' : 'diam'), [0], false, { min: 300 })[0], A = kaki(acuan), T0 = m.terbang && tembaga(acuan);
  const px = m.tinggi * m.rapat, sv = px / A.tinggi, unit = 1 / (m.rapat * m.drawW * 1.29); // sv: skala video
  for (const [gerak, g] of Object.entries(m.gerak)) {
    if (hanya && hanya !== gerak) continue;
    let list; // [gambar, skala, jangkar x, jangkar y]
    if (g[0] === 'f') {
      const s = pisah(`${SRC}serang/${g[1]}.jpg`, (g[3] || {}).er), k = s.map(kaki);
      const sk = m.terbang ? px / k[0].tinggi * 1.0 : px / k[0].tinggi, lebar = Math.max(...g[2].filter((n) => !((g[3] || {}).kiri || []).includes(n)).map((n) => k[n - 1].b - k[n - 1].a));
      const t0 = m.terbang && tembaga(s[0]);
      list = g[2].map((n) => {
        if (m.terbang) { const c = tembaga(s[n - 1]); return [s[n - 1], sk, c.x - (T0.x - (A.a + A.b) / 2) * sv / sk, c.y + (A.y - T0.y) * sv / sk]; }
        const f = k[n - 1], kiri = ((g[3] || {}).kiri || []).includes(n);
        return [s[n - 1], sk, kiri ? f.a + lebar / 2 : (f.a + f.b) / 2, f.y];
      });
    } else {
      let fr = g[2];
      if (g[0] === 'putar') { const [v, a, l] = putaran(vid(g[1]), g[2], g[3]); fr = Array.from({ length: g[4] }, (_, i) => Math.round(a + l * i / g[4])); console.log(nama, gerak, 'putaran', a, l, v.toFixed(0)); }
      const o = K.frames(vid(g[1]), fr.concat(0), false, { min: 300 }), k = kaki(o[0]);
      const y = m.terbang ? tembaga(o[0]).y + A.y - T0.y : k.y;
      const x = m.terbang ? tembaga(o[0]).x + (A.a + A.b) / 2 - T0.x : (k.a + k.b) / 2;
      list = fr.map((n) => [bersih(o[n], m), sv, x, y]);
    }
    // Kotak bersama relatif terhadap jangkar
    const B = [1e9, 1e9, -1e9, -1e9];
    for (const [o, s, ax, ay] of list) { const b = L.kotak(o, 20); B[0] = Math.min(B[0], (b[0] - ax) * s); B[1] = Math.min(B[1], (b[1] - ay) * s); B[2] = Math.max(B[2], (b[2] + 1 - ax) * s); B[3] = Math.max(B[3], (b[3] + 1 - ay) * s); }
    const x0 = Math.floor(B[0]) - 4, y0 = Math.floor(B[1]) - 4, w = Math.ceil(B[2]) + 4 - x0, h = Math.ceil(B[3]) + 4 - y0;
    const cols = Math.min(list.length, Math.floor(4090 / w)), rows = Math.ceil(list.length / cols), lembar = L.baru(w * cols, h * rows);
    list.forEach(([o, s, ax, ay], i) => {
      const c = L.baru(w, h);
      L.tempel(c, o, ax, ay, -x0, -y0, 0, s);
      terang(c, nama === 'b3' ? 0.88 : 0.74);
      for (let y = 0; y < h; y++) c.d.copy(lembar.d, (((i / cols | 0) * h + y) * lembar.w + (i % cols) * w) * 4, y * w * 4, (y + 1) * w * 4);
    });
    const key = `m3_${nama}_${gerak}`;
    X('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${lembar.w}x${lembar.h}`, '-i', '-', '-c:v', 'libwebp', '-quality', '86', '-compression_level', '6', OUT + key + '.webp'], { input: lembar.d });
    tabel[key] = [list.length, cols, w, h, +(x0 * unit).toFixed(4), +(y0 * unit).toFixed(4), +unit.toFixed(6)];
    L.tulis(lembar, `${SRC}gerak/periksa_${nama}_${gerak}.jpg`, [120, 130, 150]);
    console.log(key, tabel[key].join(' '), (fs.statSync(OUT + key + '.webp').size / 1024 | 0) + 'KB');
  }
  fs.writeFileSync(berkas(p), JSON.stringify(tabel));
  if (process.env.TABEL !== '0') pasang(tabel);
}

// Pasang ke tabel di index.html (hanya baris yang dirakit kali ini yang diganti)
function pasang(tabel) {
  const f = ROOT + '/index.html', s = fs.readFileSync(f, 'utf8'), re = /\/\*S3_MOVES\*\/\{[\s\S]*?\}\/\*END_S3\*\//;
  if (re.test(s)) {
    const lama = eval('(' + s.match(re)[0] + ')'), baru = { ...lama, ...tabel };
    const isi = Object.keys(baru).map((k) => `        ${k}: [${baru[k].join(', ')}]`).join(',\n');
    fs.writeFileSync(f, s.replace(re, () => `/*S3_MOVES*/{\n${isi}\n      }/*END_S3*/`));
  }
}
