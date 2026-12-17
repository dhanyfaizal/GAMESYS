// Mengolah karakter_baru/ (sheet PNG dan video) menjadi aset hero kedua di assets/game/f_*.webp.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-fighter.js
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const SRC = path.join(__dirname, '..', 'karakter_baru');
const OUT = path.join(__dirname, '..', 'assets', 'game');
const PIVOT_Y = 0.94;          // Telapak kaki di dalam sel, sama dengan index.html
const BODY = 0.69;             // Tinggi badan berdiri terhadap sel (hero pertama: 0.68)

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 29 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const find = (dir, ext) => {
  const f = fs.readdirSync(path.join(SRC, dir)).find((n) => n.toLowerCase().endsWith(ext));
  if (!f) throw new Error(`Tidak ada ${ext} di karakter_baru/${dir}`);
  return path.join(SRC, dir, f);
};

// stand = tinggi badan saat berdiri tegak dalam piksel sumber (disamakan lewat ukuran kepala)
const SHEETS = {
  lompat: { w: 4098, h: 4098, cols: 3, rows: 3, stand: 973 },
  lari: { w: 4098, h: 4098, cols: 3, rows: 3, stand: 1290 },
  pukulan: { w: 4098, h: 4098, cols: 3, rows: 3, stand: 1310 },
  tendangan: { w: 4098, h: 4098, cols: 3, rows: 3, stand: 1135 },
  finisher: { w: 5440, h: 3060, cols: 5, rows: 3, stand: 800 }
};
const VIDEOS = { diam: { stand: 671, foot: 706 }, kalah: { stand: 640, foot: 690 }, terluka: { stand: 632 } };

const loaded = {};
function sheetCell(name, n) { // n mulai dari 1, kiri ke kanan lalu ke bawah
  const s = SHEETS[name];
  const px = loaded[name] || (loaded[name] = ff(['-i', find(name, '.png'), '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']));
  const cw = Math.floor(s.w / s.cols), ch = Math.floor(s.h / s.rows);
  const x0 = ((n - 1) % s.cols) * cw, y0 = Math.floor((n - 1) / s.cols) * ch;
  const raw = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) px.copy(raw, y * cw * 4, ((y0 + y) * s.w + x0) * 4, ((y0 + y) * s.w + x0 + cw) * 4);
  return clean(raw, cw, ch, false);
}
function videoFrame(name, t) {
  const raw = ff(['-ss', String(t), '-i', find(name, '.mp4'), '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  return clean(raw, 1280, 720, true);
}

// Hapus latar dan sisa hijau di tepi. Jaket hijau tua aman: hijaunya kurang dari 1,7x warna lain.
function clean(raw, w, h, keyed) {
  const im = new Float32Array(w * h * 4), alpha = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = raw[i * 4], g = raw[i * 4 + 1], b = raw[i * 4 + 2], m = Math.max(r, b, 1);
    let a = keyed ? 1 : Math.max(0, (raw[i * 4 + 3] / 255 - 0.25) / 0.75);
    if (g - m > 26) a *= Math.max(0, Math.min(1, (2.25 - g / m) / 0.5));
    alpha[i] = a < 0.06 ? 0 : a;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (!alpha[i]) continue;
    let edge = 1; // Alfa terkecil di sekitar titik ini
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const X = x + dx, Y = y + dy;
      if (X >= 0 && Y >= 0 && X < w && Y < h) edge = Math.min(edge, alpha[Y * w + X]);
    }
    const a = alpha[i], r = raw[i * 4], b = raw[i * 4 + 2];
    const g = edge < 0.9 ? Math.min(raw[i * 4 + 1], Math.max(r, b) + 8) : raw[i * 4 + 1];
    im[i * 4] = r * a; im[i * 4 + 1] = g * a; im[i * 4 + 2] = b * a; im[i * 4 + 3] = a;
  }
  dropSpecks(im, w, h);
  return { im, w, h };
}

// Buang bintik kecil yang terlepas (sisa garis putus-putus dari pemotongan latar)
function dropSpecks(im, w, h) {
  const seen = new Uint8Array(w * h), stack = [];
  for (let s = 0; s < w * h; s++) {
    if (seen[s] || im[s * 4 + 3] < 0.06) continue;
    const part = [];
    stack.push(s); seen[s] = 1;
    while (stack.length) {
      const i = stack.pop(); part.push(i);
      const x = i % w;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
        if (j < 0 || j >= w * h || seen[j] || im[j * 4 + 3] < 0.06) continue;
        seen[j] = 1; stack.push(j);
      }
    }
    if (part.length < 60) for (const i of part) im.fill(0, i * 4, i * 4 + 4);
  }
}

function measure({ im, w, h }) {
  let foot = 0, tx = 0, ty = 0, tn = 0;
  for (let y = 0; y < h; y++) {
    let solid = 0;
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4;
      if (im[o + 3] < 0.9) continue;
      solid++;
      const r = im[o], g = im[o + 1], b = im[o + 2];
      if (g > 50 && g < 150 && g > r * 1.4 && g > b * 1.15) { tx += x; ty += y; tn++; } // Jaket hijau = badan
    }
    if (solid > 12) foot = y;
  }
  let a = w, z = 0;
  for (let y = Math.max(0, foot - Math.round(h * 0.05)); y <= foot; y++) for (let x = 0; x < w; x++) {
    if (im[(y * w + x) * 4 + 3] > 0.9) { a = Math.min(a, x); z = Math.max(z, x); }
  }
  return { foot, feet: (a + z) / 2, torsoX: tx / tn, torsoY: ty / tn };
}

function blit({ im, w, h }, out, outW, dx, dy, size, fx0, fy0, s) {
  for (let oy = 0; oy < size; oy++) for (let ox = 0; ox < size; ox++) {
    const x0 = Math.floor(fx0 + ox * s), y0 = Math.floor(fy0 + oy * s);
    const x1 = Math.max(x0 + 1, Math.floor(fx0 + (ox + 1) * s)), y1 = Math.max(y0 + 1, Math.floor(fy0 + (oy + 1) * s));
    let R = 0, G = 0, B = 0, A = 0;
    for (let y = Math.max(0, y0); y < Math.min(h, y1); y++) for (let x = Math.max(0, x0); x < Math.min(w, x1); x++) {
      const i = (y * w + x) * 4;
      R += im[i]; G += im[i + 1]; B += im[i + 2]; A += im[i + 3];
    }
    const c = (x1 - x0) * (y1 - y0);
    if (A / c < 0.01) continue;
    const o = ((dy + oy) * outW + dx + ox) * 4;
    out[o] = Math.min(255, R / A); out[o + 1] = Math.min(255, G / A); out[o + 2] = Math.min(255, B / A);
    out[o + 3] = Math.round((A / c) * 255);
  }
}

// frames: [sumber, nomor sel atau detik video, acuan x]. Acuan: feet = tengah kaki, torso = badan, air = melayang, angka = x tetap
// span = lebar sel dibanding sel biasa, untuk pose yang sangat lebar
function build(name, cols, cell, frames, span = 1) {
  const only = process.argv.slice(2);
  if (only.length && !only.includes(name)) return;
  const rows = Math.ceil(frames.length / cols), outW = cols * cell;
  const out = Buffer.alloc(outW * rows * cell * 4);
  frames.forEach(([src, n, anchor], f) => {
    const video = VIDEOS[src], info = video || SHEETS[src];
    const pic = video ? videoFrame(src, n) : sheetCell(src, n);
    const m = measure(pic), scale = info.stand * span / (cell * BODY);
    const px = typeof anchor === 'number' ? anchor : anchor === 'feet' ? m.feet : m.torsoX;
    let py = video && video.foot ? video.foot : m.foot;
    if (anchor === 'air') py = Math.max(m.foot, m.torsoY + info.stand * 0.62); // Kaki tertekuk: badan tetap setinggi semula
    blit(pic, out, outW, (f % cols) * cell, Math.floor(f / cols) * cell, cell, px - (cell / 2) * scale, py - cell * PIVOT_Y * scale, scale);
  });
  const file = path.join(OUT, name + '.webp');
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${outW}x${rows * cell}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '86', '-compression_level', '6', file], out);
  console.log(name.padEnd(12), `${outW}x${rows * cell}`, Math.round(fs.statSync(file).size / 1024) + ' KB');
}

// Avatar obrolan: [nama, sumber, sel, x, y, sisi] dalam piksel sel sumber
function portrait(name, src, n, x, y, w, h) {
  const only = process.argv.slice(2);
  if (only.length && !only.includes(name)) return;
  const pic = sheetCell(src, n), crop = Buffer.alloc(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = x + i, Y = y + j;
    if (X < 0 || Y < 0 || X >= pic.w || Y >= pic.h) continue;
    const s = (Y * pic.w + X) * 4, o = (j * w + i) * 4, a = pic.im[s + 3];
    for (let c = 0; c < 3; c++) crop[o + c] = a ? Math.min(255, pic.im[s + c] / a) : 0;
    crop[o + 3] = Math.round(a * 255);
  }
  const W = Math.round(460 * w / h / 2) * 2;
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-i', '-', '-vf', `scale=${W}:460:flags=lanczos`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', path.join(OUT, name + '.webp')], crop);
  console.log(name, `${W}x460`);
}

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
build('f_run', 4, 360, range(1, 8).map((n) => ['lari', n, 'torso']));
build('f_action', 6, 360, [
  ['tendangan', 1, 'feet'],                                                   // 0 kuda-kuda
  ...range(1, 6).map((n) => ['pukulan', n, 'feet']),                          // 1-6 jab lalu pukulan lurus
  ...range(4, 9).map((n) => ['tendangan', n, 'feet']),                        // 7-12 tendangan
  ['lompat', 2, 'feet'], ['lompat', 3, 'air'], ['lompat', 4, 'air'], ['lompat', 6, 'air'], ['lompat', 7, 'air'], ['lompat', 8, 'feet'], // 13-18
  ['finisher', 3, 'feet'],                                                    // 19 menyerbu rendah (slide)
  ['terluka', 1.2, 'feet'], ['terluka', 1.7, 'feet']                          // 20-21 terluka
]);
build('f_finisher', 5, 480, range(1, 15).map((n) => ['finisher', n, 'feet']), 1.5);
build('f_emote', 6, 320, [
  ...range(0, 29).map((i) => ['diam', +(0.25 + i / 7.5).toFixed(3), 640]),    // 0-29 memainkan pensil
  ...[4.9, 5.0, 5.2, 5.4, 6.8, 7.7].map((t) => ['diam', t, 640])              // 30-35 gaya menang
]);
build('f_defeat', 4, 320, [1.6, 2.1, 2.5, 3.6, 4.5, 5.0, 5.33, 5.5, 5.67, 5.83, 6.3, 6.7].map((t) => ['kalah', t, 640]));
portrait('talk_f_serious', 'lompat', 1, 500, 235, 340, 340);
portrait('talk_f_smile', 'lari', 6, 520, 60, 520, 520);
