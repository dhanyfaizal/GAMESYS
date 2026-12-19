// Mengolah pijakan, hadiah, hiasan, dan benda pecah menjadi lembar 3x3 di assets/game/.
// Stage 1: karakter_baru/upgrade/cerita/ (latar magenta). Stage 2: karakter_baru/upgrade/latar_stage2/ (latar hijau).
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-benda.js [platforms] [items] [decor_campus] [s2_platforms] [s2_decor_campus] [s2_props]
// Letak permukaan pijakan harus cocok dengan PLATFORM_CELLS di index.html.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const UP = path.join(__dirname, '..', 'karakter_baru', 'upgrade'), OUT = path.join(__dirname, '..', 'assets', 'game');
const FILES = {
  platforms: ['cerita', 'Redrawing_game_platforms'], items: ['cerita', 'Redraw_game_pickup'], decor_campus: ['cerita', 'Redrawing_sprite_sheet'],
  s2_platforms: ['latar_stage2', 'Redraw_sprite_sheet'], s2_decor_campus: ['latar_stage2', 'Create_volcanic'], s2_props: ['latar_stage2', 'Creating_sprite']
};
const want = (k) => process.argv.length < 3 || process.argv.slice(2).includes(k);
// Ukuran gambar sumber. Sel Stage 2 yang tidak rapi di kisi ditulis sebagai [x, y, lebar, tinggi]
const sizeOf = (key) => (key.startsWith('s2_') ? [2752, 1536] : [2720, 1530]);
const RECTS = {
  s2_decor_campus: [[240, 4, 620, 566], [1052, 4, 620, 566], [1848, 4, 620, 566], [250, 528, 620, 600], [1200, 500, 360, 620], [1940, 530, 396, 600], [240, 1140, 640, 372], [1110, 1200, 530, 310], [2338, 790, 400, 720]],
  s2_props: [[120, 40, 380, 480], [700, 40, 470, 480], [2090, 150, 600, 370], [70, 550, 480, 470], [690, 550, 490, 470], [1330, 580, 570, 420], [110, 1050, 400, 460], [730, 1050, 400, 460], [1360, 1170, 540, 340]]
};

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
// Tiap sel: warna premultiplied tanpa magenta, dan kotak pembatas isinya
function load(key) {
  const [dir, start] = FILES[key], [W, H] = sizeOf(key), green = key.startsWith('s2_');
  const f = fs.readdirSync(path.join(UP, dir)).find((n) => n.startsWith(start));
  if (!f) throw new Error('Gambar sumber tidak ditemukan: ' + start);
  const px = ff(['-i', path.join(UP, dir, f), '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  return Array.from({ length: 9 }, (_, c) => {
    const [x0, y0, w, h] = RECTS[key] ? RECTS[key][c] : [Math.round((c % 3) * W / 3) + 4, Math.round(((c / 3) | 0) * H / 3) + 4, 898, 502];
    const im = new Float32Array(w * h * 4), box = { x0: w, x1: 0, y0: h, y1: 0 };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = ((y0 + y) * W + x0 + x) * 3, o = (y * w + x) * 4, r = px[i], g = px[i + 1], b = px[i + 2], spill = green ? g - Math.max(r, b) : Math.min(r, b) - g;
      let a = spill < 26 ? 1 : 1 - (spill - 26) / 200;
      a = a < 0.14 ? 0 : a;
      if (!a) continue;
      if (green) { // Hijau yang tersisa di tepi dibuang
        im[o] = r; im[o + 2] = b; im[o + 3] = a; im[o + 1] = Math.min(Math.max(0, g - (1 - a) * 255), Math.max(r, b) * 0.92);
      } else {
      let R = Math.max(0, r - (1 - a) * 255), G = g, B = Math.max(0, b - (1 - a) * 255);
      const lim = G + 18 * a; // Pantulan magenta di tepi
      if (Math.min(R, B) > lim) { if (R < B) B = Math.max(R, lim); B = Math.min(B, lim); }
      im[o] = R; im[o + 1] = G; im[o + 2] = B; im[o + 3] = a;
      }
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

// Baris permukaan (enam pijakan melayang), lalu badan batu yang diulang dan permukaannya, di gambar sumber
const SURFACE = {
  platforms: { tops: [232, 236, 238, 282, 286, 286], low: [238, 418, 142], tall: [204, 360, 42] },
  s2_platforms: { tops: [248, 248, 248, 300, 308, 304], low: [256, 424, 172], tall: [212, 372, 58] }
};
for (const key of Object.keys(SURFACE)) if (want(key)) {
  const S = 340, out = Buffer.alloc(S * S * 36), cells = load(key), { tops, low, tall } = SURFACE[key];
  if (key === 'platforms') for (const { im } of cells.slice(6)) for (let o = 0; o < im.length; o += 4) { im[o] *= 0.87; im[o + 1] *= 0.85; im[o + 2] *= 0.79; } // Batu dihangatkan supaya menyatu dengan hutan
  const mid = (c) => (c.box.x0 + c.box.x1) / 2, wide = (c) => c.box.x1 - c.box.x0;
  // Pulau dan jembatan: [lebar pijakan, tengah, permukaan] di sel keluaran, permukaan sumbernya dari SURFACE
  [[0.54, 0.5, 0.345], [0.76, 0.5, 0.345], [0.96, 0.495, 0.345], [0.98, 0.5, 0.53], [0.98, 0.5, 0.55], [0.98, 0.5, 0.55]]
    .forEach(([w, cx, top], n) => { const c = cells[n]; place(c, out, S, n, mid(c), tops[n], cx * S, top * S, w * S / wide(c)); });
  const block = (n, a, b, w, top, bottom, sy) => {
    const c = repeatRows(cells[n], a, b);
    place(c, out, S, n, mid(c), sy, 0.5 * S, top * S, w * S / wide(c), (bottom - top) * S / (c.box.y1 - sy));
  };
  block(6, low[0], low[1], 0.77, 0.145, 0.865, low[2]);
  block(7, tall[0], tall[1], 0.46, 0.075, 0.93, tall[2]);
  const stairs = cells[8]; // 1.15 = sedikit ditinggikan
  place(stairs, out, S, 8, mid(stairs), stairs.box.y1, 0.5 * S, 0.86 * S, 0.9 * S / wide(stairs), 1.15 * 0.9 * S / wide(stairs));
  save(key, out, S);
}

for (const key of ['decor_campus', 's2_decor_campus']) if (want(key)) {
  const S = 340, out = Buffer.alloc(S * S * 36), second = key !== 'decor_campus';
  const cells = load(key).map((c, n) => (second && n !== 6 ? keepLargest(c) : c)); // Sel Stage 2 berdempetan: ujung benda tetangga dibuang
  // [tinggi terbesar, lebar terbesar] dan letak alas (DECOR_BOTTOM di index.html) sebagai pecahan sel
  const BASE = [0.988, 0.988, 0.988, 0.971, 0.988, 0.968, 0.932, 0.941, 0.938];
  const FIT = second ? [null, null, null, [0.93, 0.92], [0.97, 0.9], [0.9, 0.9], [0.62, 0.94], [0.5, 0.8], [0.93, 0.9]]
    : [null, null, null, [0.6, 0.92], [0.97, 0.9], [0.9, 0.9], [0.8, 0.96], [0.8, 0.8], [0.93, 0.9]];
  cells.forEach((c, n) => {
    const flag = n < 3, b = flag ? { x0: second ? 30 : 246, x1: second ? 600 : 664, y0: cells[0].box.y0, y1: cells[0].box.y1 } : c.box; // Tiga gambar bendera: tiang tetap di tempat
    const [fh, fw] = flag ? [0.95, 0.95] : FIT[n], k = Math.min(fh * S / (b.y1 - b.y0), fw * S / (b.x1 - b.x0));
    place(c, out, S, n, (b.x0 + b.x1) / 2, b.y1, S / 2, BASE[n] * S, k);
  });
  save(key, out, S);
}

// Benda pecah: utuh, retak, hancur. Satu skala tiap baris, berdiri di baris 244 seperti lembar props Stage 1
if (want('s2_props')) {
  const S = 260, out = Buffer.alloc(S * S * 36), cells = load('s2_props');
  for (const { im } of cells) for (let o = 0; o < im.length; o += 4) if (im[o + 1] > im[o] * 0.74 && im[o + 2] < im[o] * 0.45) im[o + 1] = im[o] * 0.5; // Cahaya bara yang tercampur latar hijau
  cells.forEach((c, n) => {
    const whole = cells[n - (n % 3)].box, b = c.box, k = 160 / (whole.y1 - whole.y0);
    place(c, out, S, n, (b.x0 + b.x1) / 2, b.y1, S / 2, 245, k);
  });
  save('s2_props', out, S);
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
