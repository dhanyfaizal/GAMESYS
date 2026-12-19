// Mengubah dua video petir (latar hitam) di karakter_baru/arka_baru/petir/ menjadi lapisan belakang dan depan untuk Skill R Arka.
// Hasil: assets/game/a_petir_belakang.webp dan a_petir_depan.webp, ukurannya ditulis ke A_MOVES di index.html.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-petir.js
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'karakter_baru', 'arka_baru', 'petir');
const W = 720, H = 1280, SMALL = 0.5; // Disimpan setengah ukuran supaya hemat memori
const R = (a, b, step = 1) => { const r = []; for (let i = a; i <= b; i += step) r.push(i); return r; };

// Urutan gambar: 4 mengumpul, 19 menyambar, 8 memudar (dipakai drawSky di index.html). x, ground = titik sambaran di video;
// top = batas atas yang disimpan; clear = tinggi badan Arka yang ditipiskan di tengah supaya ia tetap terlihat
const LAYERS = [
  { key: 'a_petir_belakang', id: 'Lightning', x: 363, ground: 1015, top: 360, frames: [...R(8, 23, 5), ...R(28, 82, 3), ...R(86, 107, 3)] },
  { key: 'a_petir_depan', id: 'Animating', x: 372, ground: 1130, top: 320, clear: 235, frames: [...R(8, 23, 5), ...R(26, 80, 3), ...R(84, 98, 2)] }
];

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 2 ** 31 - 1 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const ramp = (v, a, b) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };

const game = path.join(ROOT, 'index.html'), mark = /\/\*A_MOVES\*\/(.*?)\/\*END_A\*\//s;
let html = fs.readFileSync(game, 'utf8');
const moves = new Function('return ' + html.match(mark)[1])();

for (const a of LAYERS) {
  const file = fs.readdirSync(SRC).find((n) => n.includes(a.id));
  if (!file) throw new Error('Tidak ada video ' + a.id);
  const w = W * SMALL, h = Math.round((H - a.top) * SMALL / 2) * 2, n = a.frames.length;
  const raw = ff(['-i', path.join(SRC, file), '-vf', `select='${a.frames.map((f) => `eq(n,${f})`).join('+')}',crop=${W}:${h / SMALL}:0:${a.top},scale=${w}:${h}:flags=area`, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  if (raw.length !== n * w * h * 4) throw new Error('Jumlah gambar tidak cocok: ' + file);
  const cols = Math.floor(4000 / w), W2 = cols * w, H2 = Math.ceil(n / cols) * h, out = Buffer.alloc(W2 * H2 * 4);
  for (let f = 0; f < n; f++) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = ((f * h + y) * w + x) * 4, px = x / SMALL, py = y / SMALL + a.top;
    const m = Math.max(raw[i], raw[i + 1], raw[i + 2]);
    let k = Math.max(0, (m - 16) / 239); // Hitam menjadi tembus pandang, makin terang makin pekat
    if (k <= 0) continue;
    k *= ramp(Math.min(px, W - px), 0, 90) * ramp(H - py, 0, 40); // Tepi video memudar, tidak terpotong lurus
    if (a.clear) k *= 1 - 0.82 * (1 - ramp(Math.abs(px - a.x), 45, 120)) * ramp(py, a.ground - a.clear - 90, a.ground - a.clear);
    const o = ((Math.floor(f / cols) * h + y) * W2 + (f % cols) * w + x) * 4;
    for (let c = 0; c < 3; c++) out[o + c] = Math.min(255, raw[i + c] * 255 / m);
    out[o + 3] = Math.round(Math.round(31 * k) * 255 / 31); // 32 tingkat saja, supaya filenya kecil
  }
  const to = path.join(ROOT, 'assets', 'game', a.key + '.webp');
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W2}x${H2}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '70', '-compression_level', '6', to], out);
  // Satuan: lebar video = 1, titik (0, 0) = tempat petir menyentuh tanah
  moves[a.key] = [n, cols, w, h, -a.x / W, (a.top - a.ground) / W, 1 / w].map((v) => +v.toFixed(6));
  console.log(a.key, `${n} gambar ${W2}x${H2}`, Math.round(fs.statSync(to).size / 1024) + ' KB', (W2 * H2 * 4 / 1048576).toFixed(0) + ' MB memori');
}
const rows = Object.entries(moves).map(([k, v]) => `        ${k}: [${v.join(', ')}]`).join(',\n');
html = html.replace(mark, () => ('/*A_MOVES*/{\n' + rows + '\n      }/*END_A*/').replace(/\n/g, html.includes('\r\n') ? '\r\n' : '\n'));
fs.writeFileSync(game, html);
