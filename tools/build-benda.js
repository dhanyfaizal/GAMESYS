// Mengolah pijakan, hadiah, dan hiasan kampus Stage 1 (latar magenta, kisi 3x3) menjadi lembar di assets/game/.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-benda.js [platforms] [items] [decor_campus]
// Letak permukaan pijakan harus cocok dengan PLATFORM_CELLS dan STAGES[1].cells di index.html.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'karakter_baru', 'upgrade', 'cerita'), OUT = path.join(__dirname, '..', 'assets', 'game');
const FILES = { platforms: 'Redrawing_game_platforms', items: 'Redraw_game_pickup', decor_campus: 'Redrawing_sprite_sheet' };
const want = (k) => process.argv.length < 3 || process.argv.slice(2).includes(k);
const W = 2720, H = 1530, CW = W / 3, CH = H / 3;

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
// Tiap sel: warna premultiplied tanpa magenta, dan kotak pembatas isinya
function load(key) {
  const f = fs.readdirSync(SRC).find((n) => n.startsWith(FILES[key]));
  const px = ff(['-i', path.join(SRC, f), '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  return Array.from({ length: 9 }, (_, c) => {
    const x0 = Math.round((c % 3) * CW) + 4, y0 = Math.round(((c / 3) | 0) * CH) + 4, w = 898, h = 502;
    const im = new Float32Array(w * h * 4), box = { x0: w, x1: 0, y0: h, y1: 0 };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = ((y0 + y) * W + x0 + x) * 3, o = (y * w + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2], key = Math.min(r, b) - g;
      let a = key < 26 ? 1 : 1 - (key - 26) / 200;
      a = a < 0.14 ? 0 : a;
      if (!a) continue;
      let R = Math.max(0, r - (1 - a) * 255), G = g, B = Math.max(0, b - (1 - a) * 255);
      const lim = G + 18 * a; // Pantulan magenta di tepi
      if (Math.min(R, B) > lim) { if (R < B) B = Math.max(R, lim); B = Math.min(B, lim); }
      im[o] = R; im[o + 1] = G; im[o + 2] = B; im[o + 3] = a;
      if (a > 0.6) { box.x0 = Math.min(box.x0, x); box.x1 = Math.max(box.x1, x); box.y0 = Math.min(box.y0, y); box.y1 = Math.max(box.y1, y); }
    }
    return { im, w, h, box };
  });
}
// Menaruh titik sumber (sx, sy) di titik (dx, dy) sel keluaran n, dengan skala kx, ky
function place(cell, out, size, n, sx, sy, dx, dy, kx, ky = kx) {
  const { im, w, h } = cell, OW = size * 3, ox0 = (n % 3) * size, oy0 = ((n / 3) | 0) * size;
  for (let oy = 0; oy < size; oy++) for (let ox = 0; ox < size; ox++) {
    const fx = sx + (ox - dx) / kx, fy = sy + (oy - dy) / ky, s = [0, 0, 0, 0];
    let c = 0;
    for (let y = Math.floor(fy); y < fy + 1 / ky; y++) for (let x = Math.floor(fx); x < fx + 1 / kx; x++) {
      c++;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      for (let k = 0; k < 4; k++) s[k] += im[(y * w + x) * 4 + k];
    }
    if (s[3] / c < 0.02) continue;
    const o = ((oy0 + oy) * OW + ox0 + ox) * 4;
    for (let k = 0; k < 3; k++) out[o + k] = Math.min(255, s[k] / s[3]);
    out[o + 3] = Math.round((s[3] / c) * 255);
  }
}
function save(name, out, size) {
  const file = path.join(OUT, name + '.webp');
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${size * 3}x${size * 3}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '88', '-compression_level', '6', file], out);
  console.log(name.padEnd(16), Math.round(fs.statSync(file).size / 1024) + ' KB');
}
// Mengulang baris [a, b) sekali lagi, supaya batu pendek menjadi tinggi tanpa ditarik melar
function repeatRows(cell, a, b) {
  const { im, w, h, box } = cell, add = b - a, out = new Float32Array(w * (h + add) * 4);
  out.set(im.subarray(0, b * w * 4));
  out.set(im.subarray(a * w * 4), b * w * 4);
  return { im: out, w, h: h + add, box: { ...box, y1: box.y1 + add } };
}

if (want('platforms')) {
  const S = 340, out = Buffer.alloc(S * S * 36), cells = load('platforms');
  for (const { im } of cells.slice(6)) for (let o = 0; o < im.length; o += 4) { im[o] *= 0.87; im[o + 1] *= 0.85; im[o + 2] *= 0.79; } // Batu dihangatkan supaya menyatu dengan hutan
  const mid = (c) => (c.box.x0 + c.box.x1) / 2, wide = (c) => c.box.x1 - c.box.x0;
  // Pulau dan jembatan: [lebar pijakan, tengah, permukaan] di sel keluaran, lalu permukaan di gambar sumber
  [[0.54, 0.5, 0.345, 232], [0.76, 0.5, 0.345, 236], [0.96, 0.495, 0.345, 238], [0.98, 0.5, 0.53, 282], [0.98, 0.5, 0.55, 286], [0.98, 0.5, 0.55, 286]]
    .forEach(([w, cx, top, sy], n) => { const c = cells[n]; place(c, out, S, n, mid(c), sy, cx * S, top * S, w * S / wide(c)); });
  const block = (n, a, b, w, top, bottom, sy) => {
    const c = repeatRows(cells[n], a, b);
    place(c, out, S, n, mid(c), sy, 0.5 * S, top * S, w * S / wide(c), (bottom - top) * S / (c.box.y1 - sy));
  };
  block(6, 238, 418, 0.77, 0.145, 0.865, 142);
  block(7, 204, 360, 0.46, 0.075, 0.93, 42);
  const stairs = cells[8]; // 1.15 = sedikit ditinggikan
  place(stairs, out, S, 8, mid(stairs), stairs.box.y1, 0.5 * S, 0.86 * S, 0.9 * S / wide(stairs), 1.15 * 0.9 * S / wide(stairs));
  save('platforms', out, S);
}

if (want('decor_campus')) {
  const S = 340, out = Buffer.alloc(S * S * 36), cells = load('decor_campus');
  // [tinggi terbesar, lebar terbesar] dan letak alas (DECOR_BOTTOM di index.html) sebagai pecahan sel
  const BASE = [0.988, 0.988, 0.988, 0.971, 0.988, 0.968, 0.932, 0.941, 0.938];
  const FIT = [null, null, null, [0.6, 0.92], [0.97, 0.9], [0.9, 0.9], [0.8, 0.96], [0.8, 0.8], [0.93, 0.9]];
  cells.forEach((c, n) => {
    const flag = n < 3, b = flag ? { x0: 246, x1: 664, y0: cells[0].box.y0, y1: cells[0].box.y1 } : c.box; // Tiga gambar bendera: tiang tetap di tempat
    const [fh, fw] = flag ? [0.95, 0.95] : FIT[n], k = Math.min(fh * S / (b.y1 - b.y0), fw * S / (b.x1 - b.x0));
    place(c, out, S, n, (b.x0 + b.x1) / 2, b.y1, S / 2, BASE[n] * S, k);
  });
  save('decor_campus', out, S);
}

// Isi yang tembus pandang (kaca ramuan) dibuat padat, lalu diberi garis tepi terang supaya jelas di latar apa pun
function makeSolid(out, c) {
  const OW = c * 3, src = Buffer.from(out), RIM = 5;
  const near = (x, y, r, fn) => {
    const x0 = x - (x % c), y0 = y - (y % c);
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy > r * r) continue;
      const u = x + dx, v = y + dy;
      fn(u < x0 || v < y0 || u >= x0 + c || v >= y0 + c ? 0 : src[(v * OW + u) * 4 + 3], Math.hypot(dx, dy));
    }
  };
  for (let y = 0; y < OW; y++) for (let x = 0; x < OW; x++) {
    const o = (y * OW + x) * 4, a = src[o + 3] / 255;
    if (a === 1) continue;
    let inside = true, rim = 0;
    near(x, y, 3, (v) => { if (v < 40) inside = false; });
    near(x, y, RIM + 1, (v, d) => { if (v > 128) rim = Math.max(rim, Math.min(1, RIM + 1 - d)); });
    const back = inside ? [214, 236, 244] : [255, 250, 225], b = inside ? 1 : rim, all = a + b * (1 - a);
    if (all <= 0) continue;
    for (let k = 0; k < 3; k++) out[o + k] = Math.round((src[o + k] * a + back[k] * b * (1 - a)) / all);
    out[o + 3] = Math.round(all * 255);
  }
}
// Hanya bagian terbesar yang dipakai: kilau lepas di sekitar bintang akan menjadi bercak bila diberi garis tepi
function keepLargest(cell) {
  const { im, w, h } = cell, id = new Int32Array(w * h), size = [0];
  for (let s = 0; s < w * h; s++) {
    if (id[s] || im[s * 4 + 3] < 0.3) continue;
    const n = size.push(0) - 1, stack = [s];
    id[s] = n;
    while (stack.length) {
      const p = stack.pop(), x = p % w;
      size[n]++;
      for (const q of [x && p - 1, x < w - 1 && p + 1, p - w, p + w]) if (q > 0 && q < w * h && !id[q] && im[q * 4 + 3] >= 0.3) { id[q] = n; stack.push(q); }
    }
  }
  const best = size.indexOf(Math.max(...size)), box = { x0: w, x1: 0, y0: h, y1: 0 };
  for (let p = 0; p < w * h; p++) {
    if (id[p] !== best) { im.fill(0, p * 4, p * 4 + 4); continue; }
    const x = p % w, y = (p / w) | 0;
    box.x0 = Math.min(box.x0, x); box.x1 = Math.max(box.x1, x); box.y0 = Math.min(box.y0, y); box.y1 = Math.max(box.y1, y);
  }
  return { im, w, h, box };
}
if (want('items')) {
  const S = 140, out = Buffer.alloc(S * S * 36), cells = load('items').map(keepLargest);
  cells.forEach((c, n) => {
    const row = cells.slice(n - (n % 3), n - (n % 3) + 3), k = 124 / Math.max(...row.map(({ box: b }) => Math.max(b.x1 - b.x0, b.y1 - b.y0))); // Satu skala tiap baris
    place(c, out, S, n, (c.box.x0 + c.box.x1) / 2, (c.box.y0 + c.box.y1) / 2, S / 2, S / 2, k);
  });
  makeSolid(out, S);
  save('items', out, S);
}
