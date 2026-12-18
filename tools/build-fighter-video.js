// Memotong kumpulan video di karakter_baru/video/ menjadi animasi per gerakan, untuk dilihat dulu sebelum dipasang di game.
// Hasil: karakter_baru/pratinjau/<nama>.webp dan karakter_baru/pratinjau/pratinjau_animasi.html
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-fighter-video.js [nama ...]
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const SRC = path.join(__dirname, '..', 'karakter_baru', 'video');
const OUT = path.join(__dirname, '..', 'karakter_baru', 'pratinjau');
const W = 1280, H = 720, PIVOT_Y = 0.94, BODY = 0.69; // Sama dengan tools/build-fighter.js

// id = potongan nama file, stand = tinggi badan tegak, foot = garis telapak kaki, x = titik tengah badan
const VIDEOS = {
  pukulan1: { id: '4993ff7d', stand: 640, foot: 687, x: 610 },
  pukulan2: { id: '9a0fcebd', stand: 645, foot: 690, x: 620 },
  tendangan: { id: '0d1b21bf', stand: 590, foot: 684, x: 640, flip: true },
  finisher1: { id: '48c1b3b5', stand: 548, foot: 667, x: 640 },
  finisher2: { id: 'e1a553d2', stand: 575, foot: 674, x: 640, text: true },
  lari: { id: '4cb9e3f9', stand: 625, foot: 698, x: 600 },
  santai: { id: '6415272e', stand: 613, foot: 683, x: 650 },
  terluka: { id: 'b4bf8853', stand: 632, foot: 685, x: 640 }
};

const R = (a, b, step = 1) => { const r = []; for (let i = a; i <= b; i += step) r.push(i); return r; };
const bounce = (list) => [...list, ...list.slice(1, -1).reverse()];
// span = lebar sel dibanding sel biasa; fps = kecepatan putar yang disarankan; bag = hero membawa tas
const ANIMS = [
  { name: 'siaga', title: 'Siaga (diam)', src: 'finisher2', frames: bounce(R(0, 16, 2)), fps: 10, span: 1, loop: true, bag: false, note: 'Kuda-kuda menghadap kanan, bernapas pelan.' },
  { name: 'siaga_tas', title: 'Siaga (dengan tas)', src: 'pukulan2', frames: bounce(R(0, 16, 2)), fps: 10, span: 1, loop: true, bag: true, note: 'Cadangan bila hero selalu memakai tas.' },
  { name: 'santai', title: 'Menunggu lama', src: 'santai', frames: R(0, 189, 3), fps: 9, span: 1, loop: true, bag: true, note: 'Memainkan pensil, jatuh, dipungut, lalu bergaya.' },
  { name: 'lari', title: 'Lari', src: 'lari', frames: R(152, 171), fps: 28, span: 1, loop: true, bag: true, note: 'Satu putaran langkah penuh, sambungannya mulus.' },
  { name: 'dash', title: 'Menerjang (dash)', src: 'finisher2', frames: R(17, 31), fps: 26, span: 1.5, bag: false, note: 'Bisa untuk awal serangan atau gerak cepat.' },
  { name: 'slide', title: 'Slide', src: 'finisher2', frames: R(46, 57), fps: 24, span: 1.4, bag: false, note: 'Diambil dari sapuan kaki; bukan slide khusus.' },
  { name: 'salto', title: 'Lompat salto', src: 'finisher2', frames: R(90, 108), fps: 26, span: 1.5, bag: false, note: 'Berputar di udara. Lompat biasa belum ada videonya.' },
  { name: 'jab', title: 'Jab', src: 'pukulan2', frames: R(61, 69), fps: 28, span: 1.2, bag: true, note: 'Pukulan pendek dan cepat.' },
  { name: 'pukulan_lurus', title: 'Pukulan lurus', src: 'pukulan2', frames: R(77, 98), fps: 30, span: 1.4, bag: true, note: 'Ayunan dengan lengkung angin.' },
  { name: 'pukulan_terjang', title: 'Pukulan terjang', src: 'finisher2', frames: R(27, 43), fps: 28, span: 1.5, bag: false, note: 'Pilihan pukulan tanpa tas.' },
  { name: 'pukulan_ledakan', title: 'Pukulan ledakan', src: 'pukulan2', frames: [...R(106, 124), ...R(126, 138, 2), 139, 140, 141, 142], fps: 26, span: 1.5, bag: true, note: 'Cocok untuk skill Tinju Api.' },
  { name: 'tendangan_depan', title: 'Tendangan depan', src: 'tendangan', frames: R(47, 66).map((n) => n - 16), fps: 28, span: 1.2, bag: false, note: 'Arahnya dibalik supaya menghadap kanan.' },
  { name: 'tendangan_tinggi', title: 'Tendangan tinggi', src: 'tendangan', frames: R(58, 74), fps: 28, span: 1.3, bag: false, note: 'Kaki lurus setinggi dada.' },
  { name: 'tendangan_putar', title: 'Tendangan putar', src: 'tendangan', frames: R(74, 105), fps: 32, span: 1.3, bag: false, note: 'Berputar penuh; cocok untuk skill Tendangan Putar.' },
  { name: 'tendangan_putar2', title: 'Tendangan putar 2', src: 'tendangan', frames: R(137, 170), fps: 32, span: 1.3, bag: false, note: 'Versi kedua, tendangannya lebih rendah.' },
  { name: 'sapuan', title: 'Sapuan kaki berputar', src: 'finisher2', frames: R(44, 71), fps: 30, span: 1.5, bag: false, note: 'Rendah, mengenai kedua sisi.' },
  { name: 'uppercut', title: 'Pukulan ke atas', src: 'finisher2', frames: R(71, 89), fps: 26, span: 1.5, bag: false, note: 'Bagus untuk musuh yang terbang.' },
  { name: 'finisher_baru', title: 'Finisher baru', src: 'finisher2', frames: [...R(18, 36, 2), 40, ...R(44, 62, 2), 65, 69, 72, 74, 75, 76, 77, 78, 80, 82, 85, 88, ...R(90, 108, 2), 111, 114, 117, 120, 122, ...R(124, 130), 132, 134, 137, 140, ...R(144, 174, 5), 179, 184], fps: 27, span: 1.53, bag: false, note: 'Terjang, sapuan, pukulan ke atas, salto, hantaman tanah.' },
  { name: 'finisher_lama', title: 'Finisher video pertama', src: 'finisher1', frames: [24, 26, 28, 30, 32, 35, 38, 40, 42, 44, 45, 46, 47, 48, 49, 51, 53, 54, 56, 58, 60, 63, 68, 70, 71, 72, 73, 74, 76, 79, 84, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 115, 119, 123, 126, 128, 129, 130, 131, 132, 134, 136, 138, 141, 144, 148, 152, 160, 164, 168, 173, 178], fps: 30, span: 1.5, bag: false, note: 'Yang sempat dipasang kemarin, untuk pembanding.' },
  { name: 'terluka', title: 'Terluka', src: 'terluka', frames: R(16, 44, 2), fps: 20, span: 1, bag: false, note: 'Memegang perut dan membungkuk.' },
  { name: 'kalah', title: 'Kalah (berlutut)', src: 'terluka', frames: R(46, 124, 3), fps: 14, span: 1, bag: false, note: 'Jatuh berlutut. Animasi kalah yang lama tetap bisa dipakai.' },
  { name: 'bangkit', title: 'Bangkit lagi', src: 'terluka', frames: R(140, 188, 3), fps: 14, span: 1, bag: false, note: 'Bisa dipakai saat hidup kembali di titik simpan.' },
  { name: 'menang', title: 'Menang', src: 'santai', frames: R(162, 180, 2), fps: 8, span: 1, loop: true, bag: true, note: 'Bergaya dua jari sambil tersenyum.' }
];

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 2 ** 31 - 1 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}

function grab(v, frames) { // Ambil gambar bernomor tertentu dalam satu kali baca
  const file = fs.readdirSync(SRC).find((n) => n.includes(v.id));
  if (!file) throw new Error('Tidak ada video ' + v.id);
  const want = [...new Set(frames)].sort((a, b) => a - b);
  if (want.length > 50) return new Map([...grab(v, want.slice(0, 50)), ...grab(v, want.slice(50))]); // Batas panjang filter ffmpeg
  const raw = ff(['-i', path.join(SRC, file), '-vf', `select='${want.map((n) => `eq(n,${n})`).join('+')}'` + (v.flip ? ',hflip' : ''), '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  if (raw.length !== want.length * W * H * 4) throw new Error('Jumlah gambar tidak cocok');
  return new Map(want.map((n, i) => [n, raw.subarray(i * W * H * 4, (i + 1) * W * H * 4)]));
}

// Tulisan hitam di video finisher kedua: titik gelap di kotak tulisan diganti warna terdekat di atas atau bawahnya
const TEXT_BOXES = [[440, 26, 840, 62], [520, 682, 760, 706], [0, 340, 260, 384], [1020, 340, 1280, 384], [0, 682, 260, 706], [1020, 682, 1280, 706]];
function eraseText(src) {
  const raw = Buffer.from(src);
  for (const [x0, y0, x1, y1] of TEXT_BOXES) {
    const dark = (x, y) => { const o = (y * W + x) * 4; return Math.max(src[o], src[o + 2]) < 120 && src[o + 1] < 205; };
    const near = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (x + dx >= 0 && x + dx < W && dark(x + dx, y + dy)) return true; return false; };
    for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) {
      if (!near(x, y)) continue;
      for (let d = 1; d < 24; d++) {
        const Y = y - d >= y0 - 6 && !near(x, y - d) ? y - d : y + d < H - 2 && !near(x, y + d) ? y + d : -1;
        if (Y < 0) continue;
        src.copy(raw, (y * W + x) * 4, (Y * W + x) * 4, (Y * W + x) * 4 + 4);
        break;
      }
    }
  }
  return raw;
}

// Hapus latar hijau. Badan dipotong tegas; asap, garis angin, dan cahaya menjadi lapisan tembus pandang
function clean(raw, text) {
  if (text) raw = eraseText(raw);
  const bg = [0, 1, 2].map((c) => {
    const v = [];
    for (let x = 8; x < W; x += 24) for (const y of [3, 9]) v.push(raw[(y * W + x) * 4 + c]);
    return v.sort((a, b) => a - b)[v.length >> 1];
  });
  const gap = bg[1] - Math.max(bg[0], bg[2]), pure = 0.9 * gap / bg[1];
  const ramp = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
  const im = new Float32Array(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const p = [raw[i * 4], raw[i * 4 + 1], raw[i * 4 + 2]], m = Math.max(p[0], p[2], 1), spill = p[1] - m;
    if (spill > 26 && spill / p[1] > pure && p[1] < bg[1] + 8) continue; // Latar dan bayangan di lantai
    const solid = spill > 26 ? Math.max(0, Math.min(1, (2.25 - p[1] / m) / 0.5)) : 1;
    const seen = Math.max(0, Math.min(1, spill / gap)), k = Math.max(ramp(m, 85, 120), ramp(p[1], 145, 172));
    const light = p.map((v, c) => Math.max(0, v - seen * bg[c]));
    let fx = Math.max(1 - seen, Math.max(...light) / 255);
    fx = fx < 0.1 ? 0 : Math.min(1, (fx - 0.1) / 0.8);
    const a = solid * (1 - k) + fx * k;
    if (a < 0.04) continue;
    const x = i % W, y = (i - x) / W, fade = Math.max(0, Math.min(1, (Math.min(x, W - 1 - x) - 8) / 110, y / 30));
    const g = spill > 26 ? Math.min(p[1], m + 8) : p[1], body = [p[0] * solid, g * solid, p[2] * solid];
    for (let c = 0; c < 3; c++) im[i * 4 + c] = Math.min(255 * a, body[c] * (1 - k) + light[c] * k) * fade;
    im[i * 4 + 3] = a * fade;
  }
  dropSpecks(im, text);
  return im;
}

// Buang bintik kecil, dan tulisan hitam di tepi video (hanya ada di video finisher kedua)
function dropSpecks(im, text) {
  const seen = new Uint8Array(W * H), stack = [];
  for (let s = 0; s < W * H; s++) {
    if (seen[s] || im[s * 4 + 3] < 0.06) continue;
    const part = [];
    let light = 0, weight = 0, top = H, bot = 0, l = W, r = 0;
    stack.push(s); seen[s] = 1;
    while (stack.length) {
      const i = stack.pop(), x = i % W, y = (i - x) / W;
      part.push(i);
      light += im[i * 4]; weight += im[i * 4 + 3];
      top = Math.min(top, y); bot = Math.max(bot, y); l = Math.min(l, x); r = Math.max(r, x);
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j < 0 || j >= W * H || seen[j] || im[j * 4 + 3] < 0.06) continue;
        seen[j] = 1; stack.push(j);
      }
    }
    const edge = bot < 70 || top > 680 || (top > 355 && bot < 400 && (r < 250 || l > 1000));
    const letter = text && edge && bot - top < 26 && part.length < 900 && light / weight < 110;
    if (part.length < 14 || letter) for (const i of part) im.fill(0, i * 4, i * 4 + 4);
  }
}

function blit(im, out, outW, dx, dy, size, fx0, fy0, s) {
  for (let oy = 0; oy < size; oy++) for (let ox = 0; ox < size; ox++) {
    const x0 = Math.floor(fx0 + ox * s), y0 = Math.floor(fy0 + oy * s);
    const x1 = Math.max(x0 + 1, Math.floor(fx0 + (ox + 1) * s)), y1 = Math.max(y0 + 1, Math.floor(fy0 + (oy + 1) * s));
    let r = 0, g = 0, b = 0, a = 0;
    for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) {
      const i = (y * W + x) * 4;
      r += im[i]; g += im[i + 1]; b += im[i + 2]; a += im[i + 3];
    }
    const c = (x1 - x0) * (y1 - y0), o = ((dy + oy) * outW + dx + ox) * 4;
    if (a / c < 0.01) continue;
    out[o] = Math.min(255, r / a); out[o + 1] = Math.min(255, g / a); out[o + 2] = Math.min(255, b / a);
    out[o + 3] = Math.round((a / c) * 255);
  }
}

fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
for (const a of ANIMS) {
  const v = VIDEOS[a.src], order = [...new Set(a.frames)];
  a.cell = Math.round(320 * Math.max(1, a.span * 0.95) / 2) * 2;
  a.cols = Math.min(order.length, Math.floor(4000 / a.cell));
  a.seq = a.frames.map((n) => order.indexOf(n)); // Gambar yang dipakai dua kali hanya disimpan sekali
  a.file = path.join(OUT, a.name + '.webp');
  if (only.length && !only.includes(a.name) && !(only[0] === '--game' && !fs.existsSync(a.file))) continue;
  const pics = grab(v, order), outW = a.cols * a.cell, rows = Math.ceil(order.length / a.cols);
  const out = Buffer.alloc(outW * rows * a.cell * 4), scale = v.stand * a.span / (a.cell * BODY), cx = v.flip ? W - v.x : v.x;
  order.forEach((n, f) => blit(clean(pics.get(n), v.text), out, outW, (f % a.cols) * a.cell, Math.floor(f / a.cols) * a.cell, a.cell, cx - (a.cell / 2) * scale, v.foot - a.cell * PIVOT_Y * scale, scale));
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${outW}x${rows * a.cell}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', a.file], out);
  console.log(a.name.padEnd(18), `${order.length} gambar`, Math.round(fs.statSync(a.file).size / 1024) + ' KB');
}

// node tools/build-fighter-video.js --game : pasang animasi terpilih ke assets/game/ dan tulis ukurannya ke index.html.
// Ruang kosong di sekeliling badan dipangkas supaya hemat memori di HP.
const GAME = { santai: 'f_wait', lari: 'f_run', dash: 'f_dash', slide: 'f_slide', jab: 'f_jab', pukulan_lurus: 'f_straight', pukulan_terjang: 'f_lunge',
  tendangan_depan: 'f_front', tendangan_tinggi: 'f_high', tendangan_putar2: 'f_spin', sapuan: 'f_sweep', uppercut: 'f_upper',
  finisher_lama: 'f_finisher', terluka: 'f_hurt', kalah: 'f_defeat', bangkit: 'f_rise', menang: 'f_win' };
if (process.argv.includes('--game')) {
  const moves = {};
  for (const a of ANIMS) {
    if (!GAME[a.name]) continue;
    const raw = ff(['-i', a.file, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']), n = new Set(a.seq).size, w0 = a.cols * a.cell;
    let l = a.cell, r = 0, t = a.cell, b = 0;
    for (let f = 0; f < n; f++) for (let y = 0; y < a.cell; y++) for (let x = 0; x < a.cell; x++) {
      if (raw[((Math.floor(f / a.cols) * a.cell + y) * w0 + (f % a.cols) * a.cell + x) * 4 + 3] < 12) continue;
      l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
    }
    const w = r - l + 1, h = b - t + 1, cols = Math.min(n, Math.floor(4000 / w)), W2 = w * cols, H2 = h * Math.ceil(n / cols);
    const out = Buffer.alloc(W2 * H2 * 4);
    for (let f = 0; f < n; f++) for (let y = 0; y < h; y++) {
      const from = ((Math.floor(f / a.cols) * a.cell + t + y) * w0 + (f % a.cols) * a.cell + l) * 4;
      raw.copy(out, ((Math.floor(f / cols) * h + y) * W2 + (f % cols) * w) * 4, from, from + w * 4);
    }
    const key = GAME[a.name], file = path.join(__dirname, '..', 'assets', 'game', key + '.webp');
    ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W2}x${H2}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', file], out);
    const u = a.span / a.cell, q = (v) => +v.toFixed(4); // Satuan: lebar sel biasa, dihitung dari titik telapak kaki
    moves[key] = [n, cols, w, h, q((l - a.cell / 2) * u), q((t - a.cell * PIVOT_Y) * u), +u.toFixed(6)];
    console.log(key.padEnd(12), `${n} gambar ${W2}x${H2}`, Math.round(fs.statSync(file).size / 1024) + ' KB', (W2 * H2 * 4 / 1048576).toFixed(0) + ' MB memori');
  }
  const game = path.join(__dirname, '..', 'index.html'), html = fs.readFileSync(game, 'utf8'), mark = /\/\*F_MOVES\*\/.*?\/\*END\*\//s;
  if (!mark.test(html)) throw new Error('Penanda F_MOVES tidak ada di index.html');
  const rows = Object.entries(moves).map(([k, v]) => `        ${k}: [${v.join(', ')}]`).join(',\n');
  fs.writeFileSync(game, html.replace(mark, () => ('/*F_MOVES*/{\n' + rows + '\n      }/*END*/').replace(/\n/g, html.includes('\r\n') ? '\r\n' : '\n')));
  process.exit(0);
}

const data = ANIMS.map(({ name, title, note, fps, span, loop, bag, cell, cols, seq, file }) => ({ name, title, note, fps, span, loop, bag, cell, cols, seq, src: 'data:image/webp;base64,' + fs.readFileSync(file).toString('base64') }));
const page = fs.readFileSync(path.join(__dirname, 'preview-fighter.html'), 'utf8').replace('/*DATA*/[]', () => JSON.stringify(data));
fs.writeFileSync(path.join(OUT, 'pratinjau_animasi.html'), page);
console.log('pratinjau_animasi.html', (page.length / 1048576).toFixed(1) + ' MB');
