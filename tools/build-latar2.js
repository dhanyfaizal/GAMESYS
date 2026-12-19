// Mengolah latar berlapis Stage 2 di karakter_baru/upgrade/latar_stage2/ menjadi assets/game/s2_*.webp.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-latar2.js [s2_sky ...]
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'karakter_baru', 'upgrade', 'latar_stage2'), OUT = path.join(ROOT, 'assets', 'game');
const want = (k) => process.argv.length < 3 || process.argv.slice(2).includes(k);
function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}

// from = baris pertama yang dipakai, h = jumlah baris, tall = tinggi gambar setelah diperkecil (lebar tetap W)
function layer(name, start, { W = 1920, tall = 1080, from = 0, h = tall, key = true, fade = 0, far = 0 } = {}) {
  if (!want(name)) return;
  const f = fs.readdirSync(SRC).find((n) => n.startsWith(start));
  if (!f) throw new Error('Gambar sumber tidak ditemukan: ' + start);
  const px = ff(['-i', path.join(SRC, f), '-vf', `scale=${W}:${tall}:flags=lanczos`, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  const out = Buffer.alloc(W * h * 4);
  for (let y = 0; y < h && y + from < tall; y++) for (let x = 0; x < W; x++) {
    const i = ((y + from) * W + x) * 4, o = (y * W + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2];
    const spill = key ? g - Math.max(r, b) : 0;
    let a = spill < 14 ? 1 : 1 - (spill - 14) / 170;
    if (a < 0.08) continue;
    let c = [r / a, Math.max(0, g - (1 - a) * 255) / a, b / a].map((v) => Math.min(255, v));
    if (key) c[1] = Math.min(c[1], Math.max(c[0], c[2]) * 0.95);
    if (far) c = haze(far)(c);
    if (x < fade) { const t = x / fade; a *= t * t * (3 - 2 * t); }
    out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; out[o + 3] = Math.round(a * 255);
  }
  const file = path.join(OUT, name + '.webp');
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${h}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', file], out);
  console.log(name.padEnd(16), `${W}x${h}`, Math.round(fs.statSync(file).size / 1024) + ' KB');
}

// Kabut tipis: latar jauh lebih pudar supaya karakter dan boss yang gelap tetap menonjol
const haze = (k, [R, G, B] = [146, 66, 66]) => ([r, g, b]) => [r + (R - r) * k, g + (G - g) * k, b + (B - b) * k];

layer('s2_sky', 'Fantasy_game_background_sky', { key: false });
layer('s2_mid_a', 's2_mid_a', { far: 0.12 });
layer('s2_mid_b', 'Designing_volcanic_game', { far: 0.3 });
layer('s2_mid_c', 'Volcano_throne_hall', { fade: 210, far: 0.34 });
layer('s2_ground', 'Design_game_ground_layer', { from: 670, h: 320 });
layer('s2_fg_top', 'Dark_fantasy_game_border', { tall: 864, h: 410 });
layer('s2_fg_bottom', 'Game_screen_bottom', { tall: 756, from: 366, h: 260 }); // Hanya 240 baris pertama yang terlihat di layar
layer('s2_tree_divider', 'Design_giant_burnt_tree', { W: 1024, tall: 1024, far: 0.16 });
