// Membuat animasi idle bernapas dari SATU gambar hero tampak samping (latar hijau, 1:1).
// Pemakaian: node tools/make-idle.js [gambar]   (bawaan: referensi_lari/hero_samping.png)
// Titik-titik di BODY memakai gambar 1024x1024. Sesuaikan bila pose gambarnya berbeda.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.resolve(process.argv[2] || path.join(ROOT, 'referensi_lari', 'hero_samping.png'));
const OUT = path.join(ROOT, 'referensi_idle');
const S = 1024, FRAMES = 12, FPS = 6; // Satu tarikan dan embusan napas = 2 detik

const BODY = { neck: 250, shoulder: 300, hip: 570, axis: 515, tailX: 445 };
const RISE = 15;      // Bahu dan kepala naik (px)
const CHEST = 0.05;   // Dada melebar 5%
const SWAY = 13;      // Ayunan ujung ikat kepala dan syal (px)

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 29 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// Hapus latar hijau -> warna premultiplied + alpha
const px = ff(['-i', SRC, '-vf', `scale=${S}:${S}`, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
const im = new Float32Array(S * S * 4);
for (let i = 0; i < px.length; i += 4) {
  const r = px[i], g = px[i + 1], b = px[i + 2];
  const key = g - Math.max(r, b);
  let a = key < 16 ? 1 : 1 - (key - 4) / 205;
  a = a < 0.14 ? 0 : Math.min(1, a);
  if (!a) continue;
  const R = Math.max(0, Math.min(255 * a, r - (1 - a) * 25)), B = Math.max(0, Math.min(255 * a, b - (1 - a) * 10));
  im[i] = R; im[i + 1] = Math.min(Math.max(0, g - (1 - a) * 250), Math.max(R, B) + 16 * a); im[i + 2] = B; im[i + 3] = a;
}
function sample(x, y, out) {
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  out[0] = out[1] = out[2] = out[3] = 0;
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const X = x0 + i, Y = y0 + j;
    if (X < 0 || Y < 0 || X >= S || Y >= S) continue;
    const w = (i ? fx : 1 - fx) * (j ? fy : 1 - fy), o = (Y * S + X) * 4;
    for (let c = 0; c < 4; c++) out[c] += im[o + c] * w;
  }
}

fs.mkdirSync(OUT, { recursive: true });
const frames = [];
for (let f = 0; f < FRAMES; f++) {
  const p = (f / FRAMES) * Math.PI * 2;
  const breath = (1 - Math.cos(p)) / 2;             // 0 = embus, 1 = tarik penuh
  const headBreath = (1 - Math.cos(p - 0.45)) / 2;  // Kepala sedikit menyusul dada
  const buf = Buffer.alloc(S * S * 4);
  const c = [0, 0, 0, 0];
  for (let y = 0; y < S; y++) {
    // Kaki dan pinggul diam; makin ke atas makin ikut naik
    const body = 1 - smooth(BODY.shoulder, BODY.hip, y);
    const head = 1 - smooth(BODY.neck - 10, BODY.shoulder + 20, y);
    const dy = RISE * (breath * body * (1 - head) + headBreath * head);
    const chest = smooth(BODY.neck + 10, BODY.shoulder + 50, y) * (1 - smooth(430, BODY.hip, y));
    const widen = 1 + CHEST * breath * chest;
    for (let x = 0; x < S; x++) {
      let sx = BODY.axis + (x - BODY.axis) / widen;
      let sy = y + dy;
      // Kain di belakang kepala dan punggung berayun, makin ke ujung makin jauh
      if (x < BODY.tailX && y > 140 && y < 470) {
        const tip = clamp01((BODY.tailX - x) / 95) * smooth(140, 175, y) * (1 - smooth(450, 470, y));
        sy -= Math.sin(p - 0.9 - tip * 1.1) * SWAY * tip;
        sx -= Math.cos(p - 0.6) * SWAY * 0.4 * tip;
      }
      sample(sx, sy, c);
      if (c[3] < 0.01) continue;
      const o = (y * S + x) * 4;
      buf[o] = Math.min(255, c[0] / c[3]); buf[o + 1] = Math.min(255, c[1] / c[3]);
      buf[o + 2] = Math.min(255, c[2] / c[3]); buf[o + 3] = Math.round(Math.min(1, c[3]) * 255);
    }
  }
  frames.push(buf);
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${S}x${S}`, '-i', '-', path.join(OUT, `idle_${String(f + 1).padStart(2, '0')}.png`)], buf);
}
ff(['-f', 'lavfi', '-i', `color=0xcfe3ec:s=${S}x${S}:r=${FPS}`,
  '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${S}x${S}`, '-framerate', String(FPS), '-i', '-',
  '-filter_complex', '[0][1]overlay=shortest=1,crop=620:960:200:20,scale=-2:560:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse',
  '-loop', '0', path.join(OUT, 'contoh_idle.gif')], Buffer.concat(frames));
console.log(FRAMES + ' frame disimpan di ' + OUT);
