// Mengolah gambar mentah di assets/ menjadi aset siap pakai di assets/game/ (WebP transparan).
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-assets.js
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const SRC = path.join(__dirname, '..', 'assets');
const OUT = path.join(SRC, 'game');
fs.mkdirSync(OUT, { recursive: true });

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const decode = (file, vf) =>
  ff(['-i', path.join(SRC, file), ...(vf ? ['-vf', vf] : []), '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
function encode(name, buf, w, h, q = 86) {
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra',
    '-quality', String(q), '-compression_level', '6', path.join(OUT, name + '.webp')], buf);
  console.log(name.padEnd(20), `${w}x${h}`, Math.round(fs.statSync(path.join(OUT, name + '.webp')).size / 1024) + ' KB');
}

// Nama sumber: pakai assets/<kunci>.(png|jpg|jpeg) bila ada, atau nama asli dari generator
const GENERATED = {
  items: 'Game_items', enemy_small_walk: 'Imp_walk', enemy_medium_walk: 'Horned_warrior', enemy_large_walk: 'Brute_sprite',
  enemy_flying_fly: 'Bat-imp', boss_form1_walk: 'Guardian_walk', boss_form2_walk: 'Stone_golem', boss_form3_walk: 'Crystal_titan',
  fx_fire: 'Cartoon_fire', fx_beam: 'Energy_beam', props_campus: 'Breakable_campus', decor_campus: 'Game_sprite_sheet_of_campus',
  platforms: 'Jumping_platforms', tree_divider: 'Ancient_tree',
  hero_serang_1: 'Character_drawing_attack_wind-up', hero_serang_2: 'Character_drawing_slash', hero_serang_3: 'Character_drawing_in_follow',
  hero_serang_udara: 'Character_attacking_during_jump_80', hero_lompat: 'Character_jumping', hero_jatuh: 'Character_falling',
  hero_mendarat: 'Character_landing', hero_slide: 'Character_sliding', hero_terluka: 'Drawing_hurt',
  hero_kalah: 'Character_sitting_defeated', hero_menang: 'Character_celebrating'
};
function source(key) {
  const files = fs.readdirSync(SRC);
  const hit = ['png', 'jpg', 'jpeg'].map((e) => key + '.' + e).find((f) => files.includes(f))
    || files.find((f) => GENERATED[key] && f.startsWith(GENERATED[key]));
  if (!hit) throw new Error('Gambar sumber tidak ditemukan: ' + key);
  return hit;
}
// node tools/build-assets.js [nama ...] hanya membangun ulang aset yang disebut
const only = process.argv.slice(2);
const wanted = (name) => !only.length || only.includes(name);

// ---------- Memotong sel dan menghapus latar ----------
// Tiap sel keluaran mencakup CELL_SPAN x sel sumber, dengan titik tumpu (0.5, PIVOT_Y) di telapak kaki.
const N = 2048, CELL = N / 3, CELL_SPAN = 1.2, PIVOT_Y = 0.94;

// Warna -> premultiplied float. mode 'green' atau 'magenta'
function keyPixels(px, stride, x0, y0, w, h, bg, mode) {
  const keyOf = (r, g, b) => (mode === 'magenta' ? Math.min(r, b) - g : g - Math.max(r, b));
  const K = keyOf(...bg);
  const im = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = ((y0 + y) * stride + x0 + x) * 4, o = (y * w + x) * 4;
    const r = px[i], g = px[i + 1], b = px[i + 2], key = keyOf(r, g, b);
    let a = key < 16 ? 1 : 1 - (key - 4) / (K - 4);
    a = a < 0.14 ? 0 : Math.min(1, a);
    if (!a) continue;
    const un = (c, k) => Math.max(0, Math.min(255 * a, c - (1 - a) * bg[k]));
    let R = un(r, 0), G = un(g, 1), B = un(b, 2);
    if (mode === 'magenta') { const lim = G + 22 * a; if (Math.min(R, B) > lim) { if (R < B) B = Math.max(R, lim); B = Math.min(B, lim); } }
    else G = Math.min(G, Math.max(R, B) + 16 * a);
    im[o] = R; im[o + 1] = G; im[o + 2] = B; im[o + 3] = a;
  }
  return im;
}

function loadSheet(key) { return decode(source(key), `scale=${N}:${N}:flags=lanczos`); }

function cutCell(px, f, { mode = 'green', thinLines = false } = {}) {
  const col = f % 3, row = (f / 3) | 0;
  const ox0 = Math.round(col * CELL), ox1 = Math.round((col + 1) * CELL) - 1;
  const oy0 = Math.round(row * CELL), oy1 = Math.round((row + 1) * CELL) - 1;
  // Garis putih pemisah: sebuah garis dianggap pemisah bila mayoritas pikselnya putih
  const white = (x, y) => { const i = (y * N + x) * 4; return Math.min(px[i], px[i + 1], px[i + 2]) > 150; };
  const trim = (edge, dir, a, b, vert) => {
    let last = edge;
    for (let k = 0; k < 40; k++) {
      let c = 0;
      for (let t = a; t <= b; t += 4) if (vert ? white(edge + dir * k, t) : white(t, edge + dir * k)) c++;
      if (c > ((b - a) / 4) * 0.5) last = edge + dir * (k + 1);
    }
    return last + dir * 11;
  };
  const x0 = trim(ox0, 1, oy0, oy1, true), x1 = trim(ox1, -1, oy0, oy1, true);
  const y0 = trim(oy0, 1, ox0, ox1, false), y1 = trim(oy1, -1, ox0, ox1, false);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, bg = [0, 0, 0];
  for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) for (let c = 0; c < 3; c++) bg[c] += px[((y0 + 4 + y) * N + x0 + 4 + x) * 4 + c] / 196;
  const im = keyPixels(px, N, x0, y0, w, h, bg, mode);

  // Garis tanah yang ikut tergambar: potongan vertikal sangat tipis di bagian bawah sel
  if (thinLines) {
    const from = Math.floor(h * 0.72);
    for (let x = 0; x < w; x++) for (let y = from; y < h; y++) {
      if (im[(y * w + x) * 4 + 3] < 0.05) continue;
      let e = y;
      while (e < h && im[(e * w + x) * 4 + 3] >= 0.05) e++;
      if (e - y <= 13) for (let t = y; t < e; t++) im.fill(0, (t * w + x) * 4, (t * w + x) * 4 + 4);
      y = e;
    }
    // Sisa garis putih tepat di bawah telapak
    for (let y = from; y < h; y++) for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4, a = im[o + 3];
      if (a && Math.min(im[o], im[o + 1], im[o + 2]) / a > 165) im.fill(0, o, o + 4);
    }
  }
  return { im, w, h };
}

// Titik tumpu: pusat massa (x) dan baris terbawah yang benar-benar padat (y), plus tinggi badan
function measure({ im, w, h }) {
  let sx = 0, sn = 0, foot = 0, top = h;
  for (let y = 0; y < h; y++) {
    let c = 0;
    for (let x = 0; x < w; x++) if (im[(y * w + x) * 4 + 3] > 0.9) { sx += x; sn++; c++; }
    if (c > 22) { foot = y; if (top === h) top = y; }
  }
  return { x: sx / sn, foot, height: foot - top };
}

// Salin sel ke atlas dengan rata-rata area. (fx, fy) = titik sumber untuk sudut kiri atas sel keluaran
function blit(cell, out, outW, dx, dy, size, fx0, fy0, sxy, syy = sxy) {
  const { im, w, h } = cell;
  for (let oy = 0; oy < size; oy++) for (let ox = 0; ox < size; ox++) {
    const fx = fx0 + ox * sxy, fy = fy0 + oy * syy;
    let R = 0, G = 0, B = 0, A = 0, c = 0;
    for (let y = Math.floor(fy); y < fy + syy; y++) for (let x = Math.floor(fx); x < fx + sxy; x++) {
      c++;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const i = (y * w + x) * 4;
      R += im[i]; G += im[i + 1]; B += im[i + 2]; A += im[i + 3];
    }
    if (A / c < 0.01) continue;
    const o = ((dy + oy) * outW + dx + ox) * 4;
    out[o] = Math.min(255, R / A); out[o + 1] = Math.min(255, G / A); out[o + 2] = Math.min(255, B / A);
    out[o + 3] = Math.round((A / c) * 255);
  }
}

// ---------- Menyamakan warna sheet lama dengan desain baru ----------
function colorStats({ im }) {
  const m = [0, 0, 0], q = [0, 0, 0]; let n = 0;
  for (let i = 0; i < im.length; i += 4) {
    if (im[i + 3] < 0.95) continue;
    const lum = (im[i] + im[i + 1] + im[i + 2]) / 3;
    if (lum < 28 || lum > 190) continue; // Abaikan garis tepi dan kilau
    n++;
    for (let c = 0; c < 3; c++) { m[c] += im[i + c]; q[c] += im[i + c] ** 2; }
  }
  return { mean: m.map((v) => v / n), dev: q.map((v, c) => Math.sqrt(v / n - (m[c] / n) ** 2)) };
}
function recolor(cell, from, to, strength) {
  const { im } = cell;
  for (let i = 0; i < im.length; i += 4) {
    const a = im[i + 3];
    if (!a) continue;
    const p = [im[i] / a, im[i + 1] / a, im[i + 2] / a], lum = (p[0] + p[1] + p[2]) / 3;
    const glow = p[2] - p[0] > 45 || lum > 215 ? 0 : 1;                  // Rune, kristal, dan jejak tebasan tidak diubah
    const k = strength * glow * Math.min(1, lum / 45) * Math.min(1, (215 - lum) / 40);
    if (k <= 0) continue;
    for (let c = 0; c < 3; c++) {
      const gain = Math.max(0.75, Math.min(1.3, to.dev[c] / from.dev[c]));
      const v = (p[c] - from.mean[c]) * gain + to.mean[c];
      im[i + c] = Math.max(0, Math.min(255, p[c] + (v - p[c]) * k)) * a;
    }
  }
}

// ---------- Sheet karakter (telapak kaki sejajar) ----------
// like = sheet lama yang ukurannya ditiru, matchColor = sheet baru yang warnanya ditiru
function buildSheet(name, outCell, { air = false, like = null, thinLines = false, matchColor = null, strength = 0.85, idle = 0 } = {}) {
  if (!wanted(name)) return;
  const px = loadSheet(name);
  const out = Buffer.alloc(outCell * 3 * outCell * 3 * 4);
  let ratio = 1;
  if (like) ratio = measure(cutCell(px, idle, { thinLines })).height / measure(cutCell(loadSheet(like), 0)).height;
  const colors = matchColor && [colorStats(cutCell(px, 0)), colorStats(cutCell(loadSheet(matchColor), 6))];
  const scale = (CELL * CELL_SPAN * ratio) / outCell;
  for (let f = 0; f < 9; f++) {
    const cell = cutCell(px, f, { thinLines });
    if (colors) recolor(cell, colors[0], colors[1], strength);
    const m = measure(cell);
    const pivX = air ? cell.w / 2 : m.x, pivY = air ? cell.h - 1 : m.foot;
    blit(cell, out, outCell * 3, (f % 3) * outCell, ((f / 3) | 0) * outCell, outCell,
      pivX - (outCell / 2) * scale, pivY - outCell * PIVOT_Y * scale, scale);
  }
  encode(name, out, outCell * 3, outCell * 3);
}

// ---------- Sheet benda dan efek (isi sel disalin utuh) ----------
// Isi yang tembus pandang (kaca ramuan) dibuat padat, lalu diberi garis tepi terang supaya jelas di latar apa pun
function makeSolid(out, c) {
  const W = c * 3, src = Buffer.from(out), RIM = 5;
  const near = (x, y, r, fn) => {
    const x0 = x - (x % c), y0 = y - (y % c);
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy > r * r) continue;
      const u = x + dx, v = y + dy;
      fn(u < x0 || v < y0 || u >= x0 + c || v >= y0 + c ? 0 : src[(v * W + u) * 4 + 3], Math.hypot(dx, dy));
    }
  };
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 4, a = src[o + 3] / 255;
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

function buildCells(name, outCell, mode = 'green', solid = false) {
  if (!wanted(name)) return;
  const px = loadSheet(name);
  const out = Buffer.alloc(outCell * 3 * outCell * 3 * 4);
  for (let f = 0; f < 9; f++) {
    const cell = cutCell(px, f, { mode });
    blit(cell, out, outCell * 3, (f % 3) * outCell, ((f / 3) | 0) * outCell, outCell, 0, 0, cell.w / outCell, cell.h / outCell);
  }
  if (solid) makeSolid(out, outCell);
  encode(name, out, outCell * 3, outCell * 3);
}

// ---------- Hero baru: frame terpisah yang sudah transparan ----------
function buildHero(name, files, cols, outCell, pivX, pivY) {
  if (!wanted(name)) return;
  const rows = Math.ceil(files.length / cols);
  const out = Buffer.alloc(outCell * cols * outCell * rows * 4);
  const size = 1024, bodyHeight = 900; // Tinggi hero di gambar 1024x1024
  const scale = (CELL * CELL_SPAN * bodyHeight / measure(cutCell(loadSheet('hero_locomotion'), 0)).height) / outCell;
  files.forEach((file, f) => {
    const px = ff(['-i', path.join(__dirname, '..', file), '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
    const im = new Float32Array(px.length);
    for (let i = 0; i < px.length; i += 4) {
      const a = px[i + 3] / 255;
      im[i] = px[i] * a; im[i + 1] = px[i + 1] * a; im[i + 2] = px[i + 2] * a; im[i + 3] = a;
    }
    blit({ im, w: size, h: size }, out, outCell * cols, (f % cols) * outCell, ((f / cols) | 0) * outCell, outCell,
      pivX - (outCell / 2) * scale, pivY - outCell * PIVOT_Y * scale, scale);
  });
  encode(name, out, outCell * cols, outCell * rows);
}

// Pose aksi hero: [nama, tinggi kepala di gambar, titik tengah badan]. Skala disamakan lewat tinggi kepala,
// karena generator menggambar hero dengan ukuran yang berbeda-beda.
const HERO_HEAD = 210; // Tinggi kepala di gambar lari dan idle
const HERO_ACTIONS = [
  ['hero_serang_1', 224, 556], ['hero_serang_2', 230, 500], ['hero_serang_3', 217, 508], ['hero_serang_udara', 222, 530],
  ['hero_lompat', 219, 532], ['hero_jatuh', 240, 535], ['hero_mendarat', 238, 500], ['hero_slide', 228, 463],
  ['hero_terluka', 233, 532], ['hero_kalah', 315, 490], ['hero_menang', 213, 548]
];
function buildHeroActions(name, cols, outCell) {
  if (!wanted(name)) return;
  const rows = Math.ceil(HERO_ACTIONS.length / cols), size = 1024;
  const out = Buffer.alloc(outCell * cols * outCell * rows * 4);
  const base = (CELL * CELL_SPAN * 900 / measure(cutCell(loadSheet('hero_locomotion'), 0)).height) / outCell;
  HERO_ACTIONS.forEach(([key, head, pivX], f) => {
    const px = decode(source(key), `scale=${size}:${size}:flags=lanczos`), bg = [0, 0, 0];
    if (key === 'hero_menang') stampLogo(px, size);
    for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) for (let c = 0; c < 3; c++) bg[c] += px[((y + 6) * size + x + 6) * 4 + c] / 196;
    const cell = { im: keyPixels(px, size, 0, 0, size, size, bg, 'green'), w: size, h: size };
    const scale = base * head / HERO_HEAD;
    blit(cell, out, outCell * cols, (f % cols) * outCell, ((f / cols) | 0) * outCell, outCell,
      pivX - (outCell / 2) * scale, measure(cell).foot - outCell * PIVOT_Y * scale, scale);
  });
  encode(name, out, outCell * cols, outCell * rows);
}

// Pelat ikat kepala di pose menang memuat simbol yang bukan milik kampus: tutup dengan logo STIKOM.
// Koordinat pada gambar 1024x1024.
const PLATE = { x: 546.5, y: 122.5, r: 17 };
function stampLogo(px, size) {
  const n = 170, logo = decode('Logo SYS.png', `scale=${n}:${n}:flags=lanczos`);
  for (let y = Math.floor(PLATE.y - PLATE.r - 2); y <= PLATE.y + PLATE.r + 2; y++) for (let x = Math.floor(PLATE.x - PLATE.r - 2); x <= PLATE.x + PLATE.r + 2; x++) {
    const d = Math.hypot(x - PLATE.x, y - PLATE.y), cover = Math.max(0, Math.min(1, PLATE.r + 0.5 - d));
    if (!cover) continue;
    const o = (y * size + x) * 4, sum = [0, 0, 0];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
      const u = Math.min(n - 1, Math.max(0, Math.floor(((x - PLATE.x) / PLATE.r * 0.5 + 0.5) * n + i - 2)));
      const v = Math.min(n - 1, Math.max(0, Math.floor(((y - PLATE.y) / PLATE.r * 0.5 + 0.5) * n + j - 2)));
      for (let c = 0; c < 3; c++) sum[c] += logo[(v * n + u) * 4 + c] / 25;
    }
    const edge = d > PLATE.r - 1.4 ? 0.25 : 1; // Garis tepi gelap, seirama dengan gaya gambarnya
    for (let c = 0; c < 3; c++) px[o + c] = px[o + c] * (1 - cover) + sum[c] * edge * cover;
  }
}

// Avatar obrolan: kepala sampai bahu, dipotong dari gambar asli beresolusi penuh.
// [nama, sumber, nomor sel atau null, lebar, tinggi, geser x]
const PORTRAITS = [
  ['talk_hero_smile', 'hero_menang', null, 470, 400, 0], ['talk_hero_serious', 'hero_serang_3', null, 470, 400, 0],
  ['talk_npc_smile', 'npc_merchant', 0, 300, 250, 0], ['talk_npc_worry', 'npc_merchant', 7, 300, 250, 0],
  ['talk_npc_give', 'npc_merchant', 4, 300, 250, 20], ['talk_npc_laugh', 'npc_merchant', 8, 300, 250, 0]
];
function buildPortrait([name, key, f, cw, ch, dx]) {
  if (!wanted(name)) return;
  let cell;
  if (f === null) {
    const size = 1024, px = decode(source(key), `scale=${size}:${size}:flags=lanczos`), bg = [0, 0, 0];
    if (key === 'hero_menang') stampLogo(px, size);
    for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) for (let c = 0; c < 3; c++) bg[c] += px[((y + 6) * size + x + 6) * 4 + c] / 196;
    cell = { im: keyPixels(px, size, 0, 0, size, size, bg, 'green'), w: size, h: size };
  } else cell = cutCell(loadSheet(key), f);
  const { im, w, h } = cell;
  let top = 0, sx = 0, n = 0;
  for (let y = 4; y < h && !top; y++) {
    let c = 0;
    for (let x = 0; x < w; x++) if (im[(y * w + x) * 4 + 3] > 0.8) c++;
    if (c > 6) top = y;
  }
  for (let y = top + 10; y < top + ch * 0.45; y++) for (let x = 0; x < w; x++) if (im[(y * w + x) * 4 + 3] > 0.8) { sx += x; n++; }
  const x0 = Math.max(0, Math.min(w - cw, Math.round(sx / n) + dx - (cw >> 1))), y0 = Math.max(0, top - 6);
  const crop = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    const i = ((y0 + y) * w + x0 + x) * 4, o = (y * cw + x) * 4, a = y0 + y < h ? im[i + 3] : 0;
    crop[o + 3] = Math.round(Math.max(0, (a - 0.35) / 0.65) * 255); // Buang sisa cahaya tipis di sekitar item
    for (let c = 0; c < 3; c++) crop[o + c] = a ? Math.min(255, im[i + c] / a) : 0;
  }
  const H = 460, W = Math.round(cw * H / ch / 2) * 2;
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${cw}x${ch}`, '-i', '-', '-vf', `scale=${W}:${H}:flags=lanczos`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', path.join(OUT, name + '.webp')], crop);
  console.log(name.padEnd(20), `${W}x${H}`);
}

const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i + 1));
buildHero('hero_run', seq(8, (i) => `referensi_lari/hasil/lari_${i}.png`), 4, 360, 525, 955);
buildHero('hero_idle', seq(12, (i) => `referensi_idle/idle_${String(i).padStart(2, '0')}.png`), 4, 360, 515, 938);
buildHeroActions('hero_action', 4, 360);
PORTRAITS.forEach(buildPortrait);

buildSheet('enemy_small', 300, { matchColor: 'enemy_small_walk' });
buildSheet('enemy_medium', 400, { matchColor: 'enemy_medium_walk' });
buildSheet('enemy_large', 480, { matchColor: 'enemy_large_walk' });
buildSheet('enemy_flying', 340, { air: true, matchColor: 'enemy_flying_fly' });
buildSheet('enemy_small_walk', 300, { like: 'enemy_small', idle: 6 });
buildSheet('enemy_medium_walk', 400, { like: 'enemy_medium', idle: 6 });
buildSheet('enemy_large_walk', 480, { like: 'enemy_large', idle: 6, thinLines: true });
buildSheet('enemy_flying_fly', 340, { air: true });

buildSheet('boss_form1', 540, { matchColor: 'boss_form1_walk' });
buildSheet('boss_form2', 600, { matchColor: 'boss_form2_walk' });
buildSheet('boss_form3', 680, { matchColor: 'boss_form3_walk' });
buildSheet('boss_form1_walk', 540, { like: 'boss_form1', idle: 6 });
buildSheet('boss_form2_walk', 600, { like: 'boss_form2', idle: 6, thinLines: true });
buildSheet('boss_form3_walk', 680, { like: 'boss_form3', idle: 6 });

buildSheet('npc_merchant', 360);
buildSheet('props', 260);
buildSheet('props_campus', 300);
buildCells('items', 140, 'green', true);
buildCells('fx_fire', 260);
buildCells('fx_beam', 320);
buildCells('decor_campus', 340, 'magenta');
buildCells('platforms', 340, 'magenta');

function buildTree(name) {
  if (!wanted(name)) return;
  const size = 1024, px = decode(source(name), `scale=${size}:${size}:flags=lanczos`);
  const im = keyPixels(px, size, 0, 0, size, size, [px[(900 * size + 30) * 4], px[(900 * size + 30) * 4 + 1], px[(900 * size + 30) * 4 + 2]], 'magenta');
  // Tajuk terpotong lurus di tepi gambar: bentuk ulang menjadi gerumbul daun bergaris tepi gelap
  const arc = (y, period) => { const t = ((y % period) / period) * 2 - 1; return 1 - Math.sqrt(1 - t * t); };
  for (let y = 0; y < size; y++) for (const side of [0, 1]) {
    const v = y + side * 47;
    const edge = 5 + 34 * arc(v, 118) + 9 * arc(v + 11, 31) + 12 * (1 + Math.sin(v / 61));
    for (let d = 0; d < edge + 4; d++) {
      const o = (y * size + (side ? size - 1 - d : d)) * 4;
      const keep = Math.max(0, Math.min(1, d - edge + 1));
      const ink = d - edge < 3.5 ? 1 : 0;
      for (let c = 0; c < 3; c++) im[o + c] = (ink ? [22, 34, 16][c] * im[o + 3] : im[o + c]) * keep;
      im[o + 3] *= keep;
    }
  }
  const out = Buffer.alloc(size * size * 4);
  blit({ im, w: size, h: size }, out, size, 0, 0, size, 0, 0, 1);
  encode(name, out, size, size);
}
buildTree('tree_divider');

// ---------- Layer latar (skala 1920x1080, dipotong ke bagian yang berisi gambar) ----------
function layer(out, src, y = 0, h = 1080, q = 84) {
  if (!wanted(out)) return;
  encode(out, decode(src, `scale=1920:1080:flags=lanczos,crop=1920:${h}:0:${y}`), 1920, h, q);
}
layer('sky', 'layer1_sky.jpeg');
layer('mid_campus', 'layer2_midground.png');
layer('mid_forest', 'Gemini_Generated_Image_88lnmp88lnmp88ln.png');
layer('ground', 'Layer3_ground.png', 760, 320);
layer('fg_top', 'Layer4_foreground.png', 0, 360);
layer('fg_bottom', 'Layer4_foreground.png', 660, 420);

// Kuil boss: tepi kiri memudar agar menyatu dengan hutan
if (wanted('mid_temple')) {
  const w = 1920, h = 1080, buf = decode('bg3.jpeg', `scale=${w}:${h}:flags=lanczos`);
  for (let y = 0; y < h; y++) for (let x = 0; x < 210; x++) {
    const t = x / 210;
    buf[(y * w + x) * 4 + 3] = Math.round(255 * t * t * (3 - 2 * t));
  }
  encode('mid_temple', buf, w, h);
}
if (wanted('logo')) encode('logo', decode('Logo SYS.png', 'scale=256:256:flags=lanczos'), 256, 256, 90);

// ---------- Stage lain: assets/s2_<nama>.(png|jpg|jpeg) -> assets/game/s2_<nama>.webp ----------
// Hanya gambar yang sudah ada sumbernya yang diolah. Sisanya tetap memakai gambar sementara.
const hasSource = (key) => fs.readdirSync(SRC).some((f) => /\.(png|jpe?g)$/i.test(f) && f.replace(/\.\w+$/, '') === key);

// Latar lebar. Bila titik (sx, sy) berwarna hijau atau magenta polos, warna itu dijadikan transparan
function stageLayer(name, { y = 0, h = 1080, sample = [960, 30], fade = 0 } = {}) {
  if (!wanted(name)) return;
  const W = 1920, H = 1080, px = decode(source(name), `scale=${W}:${H}:flags=lanczos`);
  const i = (sample[1] * W + sample[0]) * 4, bg = [px[i], px[i + 1], px[i + 2]];
  const mode = bg[1] - Math.max(bg[0], bg[2]) > 90 ? 'green' : Math.min(bg[0], bg[2]) - bg[1] > 90 ? 'magenta' : null;
  const out = Buffer.alloc(W * h * 4);
  if (mode) blit({ im: keyPixels(px, W, 0, y, W, h, bg, mode), w: W, h }, out, W, 0, 0, W, 0, 0, 1);
  else px.copy(out, 0, y * W * 4, (y + h) * W * 4);
  for (let r = 0; r < h; r++) for (let x = 0; x < fade; x++) {
    const t = x / fade;
    out[(r * W + x) * 4 + 3] *= t * t * (3 - 2 * t);
  }
  encode(name, out, W, h, 84);
}

for (const stage of ['s2_']) {
  const each = (name, build) => { if (hasSource(stage + name)) build(stage + name); };
  for (const [name, size, opts] of [
    ['enemy_small', 300], ['enemy_medium', 400], ['enemy_large', 480], ['enemy_flying', 340, { air: true }],
    ['boss_form1', 540], ['boss_form2', 600], ['boss_form3', 680], ['props', 260]
  ]) each(name, (key) => buildSheet(key, size, opts));
  for (const [name, size] of [['enemy_small', 300], ['enemy_medium', 400], ['enemy_large', 480], ['boss_form1', 540], ['boss_form2', 600], ['boss_form3', 680]]) {
    each(name + '_walk', (key) => buildSheet(key, size, { like: hasSource(stage + name) ? stage + name : name, idle: 6 }));
  }
  each('enemy_flying_fly', (key) => buildSheet(key, 340, { air: true }));
  each('fx_beam', (key) => buildCells(key, 320));
  each('decor_campus', (key) => buildCells(key, 340, 'magenta'));
  each('platforms', (key) => buildCells(key, 340, 'magenta'));
  each('tree_divider', buildTree);
  each('sky', (key) => stageLayer(key));
  each('mid_a', (key) => stageLayer(key));
  each('mid_b', (key) => stageLayer(key));
  each('mid_c', (key) => stageLayer(key, { fade: 210 }));
  each('ground', (key) => stageLayer(key, { y: 760, h: 320 }));
  each('fg_top', (key) => stageLayer(key, { h: 360, sample: [960, 540] }));
  each('fg_bottom', (key) => stageLayer(key, { y: 660, h: 420, sample: [960, 540] }));
}
