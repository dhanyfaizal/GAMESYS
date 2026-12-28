// Mengolah gambar mentah Stage 3 (latar magenta) menjadi assets/game/s3_*.webp
// Pakai: node tools/stage3/olah.js [nama...]   tanpa nama = semua
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const L = require('../karakter/lib.js');
const ROOT = path.join(__dirname, '../..'), SRC = path.join(ROOT, 'karakter_baru/upgrade/stage3'), OUT = path.join(ROOT, 'assets/game');
const cari = (id) => { for (const d of ['asli', 'baru']) for (const f of fs.readdirSync(path.join(SRC, d))) if (f.includes(id)) return path.join(SRC, d, f); throw new Error('Tidak ada gambar ' + id); };

// Magenta -> transparan, sisa warna magenta di tepi dibuang
function kunci(o) {
  const d = o.d;
  for (let i = 0; i < d.length; i += 4) {
    const m = Math.min(d[i], d[i + 2]) - d[i + 1];
    if (m <= 34) continue;
    let a = Math.max(0, Math.min(1, (1 - m / 255 - 0.07) / 0.86));
    if (m < 70) a = Math.max(a, 1 - (m - 34) / 36 * (1 - a));
    const raw = Math.max(0.05, 1 - m / 255);
    if (a > 0) {
      d[i] = Math.max(0, Math.min(255, (d[i] - (1 - raw) * 255) / raw));
      d[i + 1] = Math.min(255, d[i + 1] / raw);
      d[i + 2] = Math.max(0, Math.min(255, (d[i + 2] - (1 - raw) * 255) / raw));
    }
    d[i + 3] = a * 255;
  }
  return o;
}
// Bagian-bagian yang terpisah
function bagian(o, batas = 40) {
  const { w, h, d } = o, lab = new Int32Array(w * h), st = new Int32Array(w * h), list = [null];
  for (let i = 0; i < w * h; i++) {
    if (lab[i] || d[i * 4 + 3] < batas) continue;
    const c = list.length, p = { n: 0, sx: 0, sy: 0 };
    let sp = 0; st[sp++] = i; lab[i] = c;
    while (sp) {
      const t = st[--sp], x = t % w, y = (t - x) / w;
      p.n++; p.sx += x; p.sy += y;
      for (const q of [x > 0 ? t - 1 : -1, x < w - 1 ? t + 1 : -1, t - w, t + w]) if (q >= 0 && q < w * h && !lab[q] && d[q * 4 + 3] >= batas) { lab[q] = c; st[sp++] = q; }
    }
    list.push(p);
  }
  return { lab, list };
}
const buang = (o, min) => { const { lab, list } = bagian(o, 8); for (let i = 0; i < lab.length; i++) if (!lab[i] || list[lab[i]].n < min) o.d[i * 4 + 3] = 0; return o; };
// Pecah lembar menjadi kolom x baris menurut titik tengah tiap bagian
function pecah(o, cols, rows) {
  const { lab, list } = bagian(o), cells = Array.from({ length: cols * rows }, () => ({ w: o.w, h: o.h, d: Buffer.alloc(o.d.length) }));
  for (let i = 0; i < lab.length; i++) {
    const p = list[lab[i]];
    if (!p || p.n < 30) continue;
    const c = Math.min(cols - 1, Math.floor(p.sx / p.n / o.w * cols)), r = Math.min(rows - 1, Math.floor(p.sy / p.n / o.h * rows));
    o.d.copy(cells[r * cols + c].d, i * 4, i * 4, i * 4 + 4);
  }
  return cells.map((c) => { const [x0, y0, x1, y1] = L.kotak(c); return { ...L.potong(c, x0, y0, x1 + 1, y1 + 1), x0, y0, x1, y1 }; });
}
function simpan(o, nama, q = 86) {
  const tmp = path.join(require('os').tmpdir(), 's3_' + nama + '.png');
  L.tulis(o, tmp);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', path.join(OUT, `s3_${nama}.webp`)]);
  fs.unlinkSync(tmp);
  console.log(nama, o.w + 'x' + o.h, Math.round(fs.statSync(path.join(OUT, `s3_${nama}.webp`)).size / 1024) + ' KB');
}
const ambil = (id) => kunci(L.baca(cari(id)));
const ubah = (nama, id, vf, q = 84) => { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', cari(id), '-vf', vf, '-c:v', 'libwebp', '-quality', String(q), path.join(OUT, `s3_${nama}.webp`)]); console.log(nama); };

const KERJA = {
  // Langit: gua pabrik lalu badai di atas benteng
  sky: () => ubah('sky', '97bea6c1', 'scale=1376:774,eq=brightness=-0.03'),
  sky_b: () => ubah('sky_b', '55464cd2', 'scale=1376:774'),
  // Bangunan: a-c pabrik, d-e benteng, f arena boss
  ...Object.fromEntries(Object.entries({ mid_a: '9b585944', mid_b: '82e9003e', mid_c: 'ab8aba76', mid_d: '16834ec7', mid_e: 'b9608621', mid_f: '2f1b0dcf' })
    .map(([nama, id]) => [nama, () => simpan(buang(ambil(id), 3000), nama)])),
  // Tanah: separuh gambar lalu cerminannya, supaya selalu menyambung
  ...Object.fromEntries([['ground', '3800cd60', 60], ['ground_b', 'c0faa0cd', 66]].map(([nama, id, atas]) => [nama, () => {
    const s = ambil(id), t = L.baru(1920, 320), k = 1920 / 1376, [, y0] = L.kotak(s, 200);
    L.tempel(t, s, 60, y0, 0, atas, 0, k);
    for (let y = 0; y < 320; y++) for (let x = 0; x < 960; x++) t.d.copy(t.d, (y * 1920 + 1919 - x) * 4, (y * 1920 + x) * 4, (y * 1920 + x) * 4 + 4);
    for (let y = atas + 30; y < 320; y++) for (let x = 0; x < 1920; x++) t.d[(y * 1920 + x) * 4 + 3] = 255;
    simpan(t, nama);
  }])),
  fg_top: () => { const s = buang(ambil('2b618f96'), 200); simpan(L.potong(s, 0, 236, 1376, 236 + 286), 'fg_top'); },
  fg_bottom: () => { const s = buang(ambil('b14be7d7'), 200), [, y0] = L.kotak(s, 200); simpan(L.potong(s, 0, y0 - 70, 1376, y0 + 116), 'fg_bottom'); },
  // Tiang penutup sambungan: 6 sel 256x768, dasar di 760
  dividers: () => {
    const t = L.baru(256 * 6, 768);
    [['b18e9d9c', 0], ['e4c6c42b', 1], ['818f2201', 0], ['c2be2c9a', 1], ['1411d701', 2], ['1411d701', 0]].forEach(([id, n], i) => {
      const c = pecah(ambil(id), 3, 1)[n], k = Math.min(1, 250 / c.w);
      L.tempel(t, c, c.w / 2, c.h, i * 256 + 128, 762, 0, k);
    });
    simpan(t, 'dividers');
  },
  platforms: () => {
    const c = pecah(ambil('848aa53a'), 3, 3), t = L.baru(1020, 1020), S = 340;
    // [lebar di sel, garis injak di sel, garis injak di gambar (px dari atas), dasar di sel]
    [[0.52, 0.345, 9], [0.74, 0.345, 9], [0.95, 0.345, 9], [0.98, 0.53, -26], [0.98, 0.55, -40], [0.98, 0.55, -40],
      [0.78, 0.145, 40, 0.865], [0.46, 0.075, 26, 0.93], [0.84, 0.276, 30, 0.86]].forEach(([lw, inj, py, dasar], i) => {
      const s = c[i], kx = lw * S / s.w, X = (i % 3) * S + S / 2, Y = Math.floor(i / 3) * S + inj * S;
      const p = py < 0 ? s.h + py : py;
      L.tempel(t, s, s.w / 2, p, X, Y, 0, kx, dasar ? (dasar - inj) * S / (s.h - p) : kx);
      console.log('pijakan', i, s.w + 'x' + s.h);
    });
    simpan(t, 'platforms');
  },
  decor_campus: () => {
    const a = pecah(ambil('4bea7af1'), 3, 3), b = pecah(ambil('5d9b69b6'), 3, 3), t = L.baru(1020, 1020), S = 340;
    const dasar = [0.975, 0.975, 0.975, 0.955, 0.98, 0.955, 0.92, 0.925, 0.93];
    for (let i = 0; i < 9; i++) {
      const s = i === 4 ? b[i] : a[i], tinggi = [0.93, 0.93, 0.93, 0.92, 0.95, 0.9, 0.66, 0.5, 0.91][i], k = Math.min(tinggi * S / s.h, 0.96 * S / s.w);
      L.tempel(t, s, i < 3 ? 130 * s.h / 330 : s.w / 2, s.h, (i % 3) * S + S / 2 - (i < 3 ? 40 : 0), (Math.floor(i / 3) + dasar[i]) * S, 0, k);
    }
    simpan(t, 'decor_campus');
  },
  // Benda hancur: 3 benda x 6 tahap (utuh, retak, jebol, meledak, runtuh, puing), dasar di 288 dari 300
  props_break: () => {
    const t = L.baru(1800, 900);
    [['31887727', 0.64], ['cb1f35d7', 0.64], ['c2c7736c', 0.64]].forEach(([id, k], r) => {
      const f = pecah(ambil(id), 3, 2), y2 = f[5].y1;
      f.forEach((s, i) => L.tempel(t, s, s.w / 2, i < 3 ? s.h : y2 - s.y0, i * 300 + 150, r * 300 + 288, 0, Math.min(k, 292 / s.w)));
    });
    simpan(t, 'props_break');
  }
};
for (const n of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(KERJA)) KERJA[n]();
