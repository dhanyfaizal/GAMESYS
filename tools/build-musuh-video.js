// Memotong video musuh di karakter_baru/upgrade/<nama>/ menjadi animasi per gerakan, untuk dilihat sebelum dipasang di game.
// Hasil: karakter_baru/pratinjau_musuh/<nama>_<gerakan>.webp dan karakter_baru/pratinjau_musuh/pratinjau_<nama>.html
// Dengan --game: membuat lembar gambar di assets/game/ dan menulis ukurannya ke M_MOVES di index.html.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-musuh-video.js imp [gerakan ... | --game]
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'karakter_baru', 'pratinjau_musuh');
const PIVOT_Y = 0.94, BODY = 0.6, CELL = 300;
const R = (a, b, step = 1) => { const r = []; for (let i = a; i <= b; i += step) r.push(i); return r; };
const bounce = (list) => [...list, ...list.slice(1, -1).reverse()];

// stand = gambar untuk mengukur tinggi badan; up = pembesar bila pada gambar itu kakinya menekuk;
// smoke = ada asap kehijauan di video yang harus ikut dibuang; span = lebar sel dibanding sel biasa
const MUSUH = {
  imp: {
    title: 'Imp',
    videos: {
      diam: { file: 'Diam.mp4', stand: 0 },
      jalan: { file: 'Jalan.mp4', stand: 0 },
      serang: { file: 'Serang.mp4', stand: 0, up: 1.06 },
      terluka: { file: 'Terluka.mp4', stand: 0 },
      kalah: { file: 'Kalah.mp4', stand: 0, smoke: true }
    },
    anims: [
      { name: 'diam', slot: 'Diam', title: 'Napas tenang', src: 'diam', frames: bounce(R(0, 26, 2)), fps: 12, span: 1, loop: true, note: 'Bernapas pelan, ekor rendah.' },
      { name: 'diam2', slot: 'Diam', title: 'Ekor bergoyang', src: 'diam', frames: bounce(R(48, 94, 2)), fps: 12, span: 1, loop: true, note: 'Ekor naik turun dan mata berkedip.' },
      { name: 'jalan', slot: 'Jalan', title: 'Jalan', src: 'jalan', frames: R(53, 85), fps: 28, span: 1, loop: true, note: 'Satu putaran langkah penuh, menyambung mulus.' },
      { name: 'ancang', slot: 'Ancang-ancang', title: 'Menarik tangan ke belakang', src: 'serang', frames: R(8, 26), fps: 24, span: 1.2, note: 'Tanda bagi pemain untuk menghindar.' },
      { name: 'serang', slot: 'Serang', title: 'Cakaran api ungu', src: 'serang', frames: R(26, 47), fps: 28, span: 1.6, note: 'Satu sabetan ke depan. Cepat dan jelas.' },
      { name: 'serang2', slot: 'Serang', title: 'Cakaran dengan kilat putih', src: 'serang', frames: R(53, 72), fps: 28, span: 1.8, note: 'Sabetan kedua di video, ditambah kilatan bintang.' },
      { name: 'serang_lengkap', slot: 'Serang', title: 'Dua cakaran berturut-turut', src: 'serang', frames: R(8, 84), fps: 30, span: 1.8, note: 'Seluruh gerakan. Mungkin terlalu lama untuk musuh kecil.' },
      { name: 'terluka', slot: 'Terluka', title: 'Terpukul di perut', src: 'terluka', frames: R(9, 31), fps: 28, span: 1.1, note: 'Meringis sambil memegang perut.' },
      { name: 'kalah', slot: 'Kalah', title: 'Berlutut lalu tumbang', src: 'kalah', frames: R(36, 84), fps: 34, span: 1.3, note: 'Dipercepat supaya selesai sebelum Imp menghilang.' }
    ],
    // Yang dipakai di game. body = tinggi badan dibanding lebar gambar lama, supaya besarnya sama
    key: 'm1_imp', body: 0.64,
    game: [
      { name: 'idle', src: 'diam', frames: R(48, 94, 3), span: 1 }, // Diputar bolak-balik
      { name: 'walk', src: 'jalan', frames: R(53, 85, 2), span: 1 },
      { name: 'windup', src: 'serang', frames: R(8, 26, 3), span: 1.2 },
      { name: 'strike', src: 'serang', frames: R(27, 45, 2), span: 1.6 },
      { name: 'hurt', src: 'terluka', frames: R(11, 31, 3), span: 1.1 },
      { name: 'dead', src: 'kalah', frames: R(36, 84, 3), span: 1.3 }
    ]
  }
};

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 2 ** 31 - 1 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}

const who = process.argv[2], cfg = MUSUH[who];
if (!cfg) throw new Error('Sebutkan nama musuh: ' + Object.keys(MUSUH).join(', '));
const only = process.argv.slice(3); // Hanya gerakan ini yang dipotong ulang
const SRC = path.join(ROOT, 'karakter_baru', 'upgrade', who);

function grab(v, frames) { // Ambil gambar bernomor tertentu; ukuran tiap video boleh berbeda
  const file = path.join(SRC, v.file);
  if (!v.w) {
    const p = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file]).stdout.toString();
    [v.w, v.h] = p.trim().split(',').map(Number);
  }
  const want = [...new Set(frames)].sort((a, b) => a - b);
  if (want.length > 50) return new Map([...grab(v, want.slice(0, 50)), ...grab(v, want.slice(50))]); // Batas panjang filter ffmpeg
  const size = v.w * v.h * 4;
  const raw = ff(['-i', file, '-vf', `select='${want.map((n) => `eq(n,${n})`).join('+')}'`, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  if (raw.length !== want.length * size) throw new Error('Jumlah gambar tidak cocok: ' + v.file);
  return new Map(want.map((n, i) => [n, raw.subarray(i * size, (i + 1) * size)]));
}

// Hapus latar hijau. Badan dipotong tegas; api dan kilatan menjadi lapisan tembus pandang (warna sudah dikalikan alfa)
function clean(raw, v) {
  const W = v.w, H = v.h;
  const bg = [0, 1, 2].map((c) => {
    const tepi = [];
    for (let x = 8; x < W; x += 24) for (const y of [3, 9]) tepi.push(raw[(y * W + x) * 4 + c]);
    return tepi.sort((a, b) => a - b)[tepi.length >> 1];
  });
  const gap = bg[1] - Math.max(bg[0], bg[2]), pure = (v.smoke ? 0.4 : 0.9) * gap / bg[1];
  const ramp = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
  const im = new Float32Array(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const p = [raw[i * 4], raw[i * 4 + 1], raw[i * 4 + 2]], m = Math.max(p[0], p[2], 1), spill = p[1] - m;
    if (spill > 26 && spill / p[1] > pure && p[1] < bg[1] + 8) continue; // Latar, asap hijau, dan bayangan
    const solid = spill > 26 ? Math.max(0, Math.min(1, (2.25 - p[1] / m) / 0.5)) : 1;
    const seen = Math.max(0, Math.min(1, spill / gap)), k = Math.max(ramp(m, 85, 120), ramp(p[1], 145, 172));
    const light = p.map((v, c) => Math.max(0, v - seen * bg[c]));
    let fx = Math.max(1 - seen, Math.max(...light) / 255);
    fx = fx < 0.1 ? 0 : Math.min(1, (fx - 0.1) / 0.8);
    const a = solid * (1 - k) + fx * k;
    if (a < 0.04) continue;
    const g = spill > 26 ? Math.min(p[1], m + 8) : p[1], body = [p[0] * solid, g * solid, p[2] * solid];
    for (let c = 0; c < 3; c++) im[i * 4 + c] = Math.min(255 * a, body[c] * (1 - k) + light[c] * k);
    im[i * 4 + 3] = a;
  }
  dropSpecks(im, W, H);
  return im;
}

function dropSpecks(im, W, H) { // Buang bintik sangat kecil
  const seen = new Uint8Array(W * H), stack = [];
  for (let s = 0; s < W * H; s++) {
    if (seen[s] || im[s * 4 + 3] < 0.06) continue;
    const part = [];
    stack.push(s); seen[s] = 1;
    while (stack.length) {
      const i = stack.pop(), x = i % W;
      part.push(i);
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j < 0 || j >= W * H || seen[j] || im[j * 4 + 3] < 0.06) continue;
        seen[j] = 1; stack.push(j);
      }
    }
    if (part.length < 24) for (const i of part) im.fill(0, i * 4, i * 4 + 4);
  }
}

// Ukur badan tegak: puncak tanduk, telapak kaki, dan titik tengah dada
function measure(v) {
  const W = v.w, H = v.h, im = v.im;
  let top = H, foot = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (im[(y * W + x) * 4 + 3] < 0.6) continue;
    top = Math.min(top, y); foot = Math.max(foot, y);
  }
  const xs = [], h = foot - top;
  for (let y = Math.round(top + h * 0.4); y < top + h * 0.65; y++) for (let x = 0; x < W; x++) if (im[(y * W + x) * 4 + 3] >= 0.6) xs.push(x);
  xs.sort((a, b) => a - b);
  return { stand: h * (v.up || 1), foot, x: xs[xs.length >> 1] };
}

function blit(im, W, H, out, outW, dx, dy, size, fx0, fy0, s) {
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

function sizeOf(v) {
  if (!v.size) {
    v.im = clean(grab(v, [v.stand]).get(v.stand), v);
    v.size = measure(v);
  }
  return v.size;
}

if (only.includes('--game')) {
  const CELL_GAME = 240, game = path.join(ROOT, 'index.html'), mark = /\/\*M_MOVES\*\/(.*?)\/\*END_M\*\//s;
  let html = fs.readFileSync(game, 'utf8'), total = 0;
  const moves = new Function('return ' + html.match(mark)[1])();
  for (const a of cfg.game) {
    const v = cfg.videos[a.src], order = a.frames, n = order.length, cell = Math.round(CELL_GAME * a.span / 2) * 2, w0 = cell * n;
    const pics = grab(v, order), size = sizeOf(v), raw = Buffer.alloc(w0 * cell * 4), scale = size.stand * a.span / (cell * cfg.body);
    order.forEach((fr, f) => blit(clean(pics.get(fr), v), v.w, v.h, raw, w0, f * cell, 0, cell, size.x - (cell / 2) * scale, size.foot - cell * PIVOT_Y * scale, scale));
    let l = cell, r = 0, t = cell, b = 0; // Pangkas ruang kosong
    for (let y = 0; y < cell; y++) for (let x = 0; x < w0; x++) {
      if (raw[(y * w0 + x) * 4 + 3] < 12) continue;
      l = Math.min(l, x % cell); r = Math.max(r, x % cell); t = Math.min(t, y); b = Math.max(b, y);
    }
    const w = r - l + 1, h = b - t + 1, cols = Math.min(n, Math.floor(4000 / w)), W2 = w * cols, H2 = h * Math.ceil(n / cols), out = Buffer.alloc(W2 * H2 * 4);
    for (let f = 0; f < n; f++) for (let y = 0; y < h; y++) {
      const from = ((t + y) * w0 + f * cell + l) * 4;
      raw.copy(out, ((Math.floor(f / cols) * h + y) * W2 + (f % cols) * w) * 4, from, from + w * 4);
    }
    const key = cfg.key + '_' + a.name, file = path.join(ROOT, 'assets', 'game', key + '.webp');
    ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W2}x${H2}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', file], out);
    const u = a.span / cell, q = (x) => +x.toFixed(4);
    moves[key] = [n, cols, w, h, q((l - cell / 2) * u), q((t - cell * PIVOT_Y) * u), +u.toFixed(6)];
    total += W2 * H2 * 4;
    console.log(key.padEnd(15), `${n} gambar ${W2}x${H2}`, Math.round(fs.statSync(file).size / 1024) + ' KB', (W2 * H2 * 4 / 1048576).toFixed(1) + ' MB memori');
  }
  console.log('Jumlah memori', (total / 1048576).toFixed(0) + ' MB');
  const rows = Object.entries(moves).map(([k, v]) => `        ${k}: [${v.join(', ')}]`).join(',\n');
  html = html.replace(mark, () => ('/*M_MOVES*/{\n' + rows + '\n      }/*END_M*/').replace(/\n/g, html.includes('\r\n') ? '\r\n' : '\n'));
  fs.writeFileSync(game, html);
  process.exit(0);
}

fs.mkdirSync(OUT, { recursive: true });
const data = [];
for (const a of cfg.anims) {
  const v = cfg.videos[a.src], order = [...new Set(a.frames)], cell = Math.round(CELL * a.span / 2) * 2;
  const file = path.join(OUT, `${who}_${a.name}.webp`), build = !only.length || only.includes(a.name);
  if (build) sizeOf(v);
  const cols = Math.min(order.length, Math.floor(4000 / cell)), rows = Math.ceil(order.length / cols), outW = cols * cell;
  if (build) {
    const pics = grab(v, order), out = Buffer.alloc(outW * rows * cell * 4), scale = v.size.stand * a.span / (cell * BODY);
    order.forEach((n, f) => blit(clean(pics.get(n), v), v.w, v.h, out, outW, (f % cols) * cell, Math.floor(f / cols) * cell, cell, v.size.x - (cell / 2) * scale, v.size.foot - cell * PIVOT_Y * scale, scale));
    ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${outW}x${rows * cell}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '4', file], out);
    console.log(a.name.padEnd(15), `${order.length} gambar`, Math.round(fs.statSync(file).size / 1024) + ' KB', JSON.stringify(v.size));
  }
  data.push({ name: a.name, title: `${a.slot}: ${a.title}`, note: a.note, fps: a.fps, span: a.span, loop: !!a.loop, cell, cols, seq: a.frames.map((n) => order.indexOf(n)), src: 'data:image/webp;base64,' + fs.readFileSync(file).toString('base64') });
}
const page = fs.readFileSync(path.join(__dirname, 'preview-fighter.html'), 'utf8')
  .replace(/Pratinjau Animasi Petarung Kampus/g, 'Pratinjau Animasi ' + cfg.title)
  .replace(", ${a.bag ? 'memakai tas' : 'tanpa tas'}", '')
  .replace('/*DATA*/[]', () => JSON.stringify(data));
const html = path.join(OUT, `pratinjau_${who}.html`);
fs.writeFileSync(html, page);
console.log(path.basename(html), (page.length / 1048576).toFixed(1) + ' MB');
