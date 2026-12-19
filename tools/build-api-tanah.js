// Mengubah video api (latar hitam) di karakter_baru/upgrade/api_tanah/ menjadi semburan api tanah Stage 2.
// Hasil: assets/game/s2_fx_vent.webp, ukurannya ditulis ke VENT_SHEET di index.html.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-api-tanah.js
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'karakter_baru', 'upgrade', 'api_tanah');
const W = 720, SMALL = 0.3, TOP = 110, BOTTOM = 1150; // Bagian video yang disimpan
const GROUND = [358, 1095]; // Titik di video yang menempel di lubang tanah
const R = (a, b, step = 1) => { const r = []; for (let i = a; i <= b; i += step) r.push(i); return r; };
// Cincin peringatan, menyembur, menyala, padam. Jumlahnya ditulis juga ke VENT_SHEET
const PARTS = [R(3, 25, 2), [27, 29, 32, 36], R(39, 87, 4), R(90, 117, 3)];

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 2 ** 31 - 1 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const file = fs.readdirSync(SRC).find((n) => n.includes('fire_pillar'));
if (!file) throw new Error('Video fire_pillar tidak ada');
const frames = PARTS.flat(), n = frames.length, w = W * SMALL, h = (BOTTOM - TOP) * SMALL;
const raw = ff(['-i', path.join(SRC, file), '-vf', `select='${frames.map((f) => `eq(n,${f})`).join('+')}',crop=${W}:${BOTTOM - TOP}:0:${TOP},scale=${w}:${h}:flags=area`, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
if (raw.length !== n * w * h * 4) throw new Error('Jumlah gambar tidak cocok');
const cols = Math.floor(4000 / w), W2 = cols * w, H2 = Math.ceil(n / cols) * h, out = Buffer.alloc(W2 * H2 * 4);
for (let f = 0; f < n; f++) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = ((f * h + y) * w + x) * 4, m = Math.max(raw[i], raw[i + 1], raw[i + 2]);
  const a = Math.min(1, (m - 16) / 170); // Hitam menjadi tembus pandang; badan api cukup pekat supaya jelas di latar terang
  if (a <= 0) continue;
  const o = ((Math.floor(f / cols) * h + y) * W2 + (f % cols) * w + x) * 4;
  for (let c = 0; c < 3; c++) out[o + c] = Math.min(255, raw[i + c] / a, raw[i + c] * 255 / m);
  out[o + 3] = Math.round(Math.round(31 * a * Math.min(1, x / 12, (w - 1 - x) / 12)) * 255 / 31);
}
const to = path.join(ROOT, 'assets', 'game', 's2_fx_vent.webp');
ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W2}x${H2}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '80', '-compression_level', '6', to], out);
const sheet = { cols, w, h, x: +(GROUND[0] / W).toFixed(4), y: +((GROUND[1] - TOP) / (BOTTOM - TOP)).toFixed(4), parts: PARTS.map((p) => p.length) };
const game = path.join(ROOT, 'index.html'), html = fs.readFileSync(game, 'utf8'), mark = /\/\*VENT\*\/.*?\/\*END_VENT\*\//s;
if (!mark.test(html)) throw new Error('Penanda VENT tidak ada di index.html');
fs.writeFileSync(game, html.replace(mark, () => '/*VENT*/' + JSON.stringify(sheet) + '/*END_VENT*/'));
console.log(`${n} gambar ${W2}x${H2}`, Math.round(fs.statSync(to).size / 1024) + ' KB', (W2 * H2 * 4 / 1048576).toFixed(0) + ' MB memori');
