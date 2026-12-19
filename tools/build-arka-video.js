// Memotong video karakter Arka di karakter_baru/karakter3/video/ menjadi animasi per gerakan, untuk dipilih sebelum dipasang di game.
// Hasil: karakter_baru/pratinjau_arka/<nama>.webp dan karakter_baru/pratinjau_arka/pratinjau_arka.html
// --baru : memakai video di karakter_baru/arka_baru/video/ (daftar potongannya di tools/arka-baru.js), hasil di karakter_baru/pratinjau_arka_baru/
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-arka-video.js [nama ...]
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const NEW = require('./arka-baru.js');
const BARU = process.argv.includes('--baru') && NEW;
const SRC = path.join(__dirname, '..', 'karakter_baru', BARU ? 'arka_baru' : 'karakter3', 'video');
for (const k in NEW.VIDEOS) NEW.VIDEOS[k].dir = path.join(__dirname, '..', 'karakter_baru', 'arka_baru', 'video');
const OLD = path.join(__dirname, '..', 'karakter_baru', 'pratinjau_arka');
const OUT = BARU ? OLD + '_baru' : OLD;
const W = 1280, H = 720, PIVOT_Y = 0.94, BODY = 0.62, CELL = 300;

// id = potongan nama file; stand = gambar ke berapa yang dipakai untuk mengukur tinggi badan tegak (diukur otomatis)
const VIDEOS = BARU ? BARU.VIDEOS : {
  diam: { id: 'Idle', stand: 0 },
  jalan: { id: 'Jalan', stand: 6 },
  lari: { id: 'Lari', stand: 24 },
  lompat: { id: 'Lompat', stand: 0 },
  pukulan: { id: 'Combo Pukulan', stand: 0 },
  tendangan: { id: 'Combo Tendangan', stand: 0 },
  putaran: { id: 'Combo Putaran', stand: 0 },
  listrik: { id: 'Skill Listrik', stand: 0 },
  finisher: { id: 'Combo Finisher', stand: 0 },
  jatuh: { id: 'Terkena', stand: 0 }
};

const R = (a, b, step = 1) => { const r = []; for (let i = a; i <= b; i += step) r.push(i); return r; };
const bounce = (list) => [...list, ...list.slice(1, -1).reverse()];
// slot = kegunaan di game; span = lebar sel dibanding sel biasa; fps = kecepatan putar yang disarankan
const ANIMS_LAMA = [
  { name: 'siaga', slot: 'Diam', title: 'Siaga (kuda-kuda)', src: 'pukulan', frames: bounce(R(10, 30, 2)), fps: 10, span: 1.1, loop: true, note: 'Siap bertarung, tangan di depan dada.' },
  { name: 'santai', slot: 'Diam', title: 'Berdiri santai', src: 'diam', frames: bounce(R(0, 12)), fps: 10, span: 1.1, loop: true, note: 'Menghadap depan, bernapas pelan.' },
  { name: 'menunggu', slot: 'Menunggu lama', title: 'Menepuk nyamuk', src: 'diam', frames: R(14, 95, 2), fps: 12, span: 1.3, note: 'Nyamuk datang, ditepuk, lalu tersenyum.' },
  { name: 'jalan', slot: 'Jalan', title: 'Jalan', src: 'jalan', frames: R(6, 37), fps: 24, span: 1.1, loop: true, note: 'Satu putaran langkah, menyambung mulus.' },
  { name: 'lari', slot: 'Lari', title: 'Lari', src: 'lari', frames: R(24, 47), fps: 28, span: 1.2, loop: true, note: 'Satu putaran langkah, menyambung mulus.' },
  { name: 'lompat', slot: 'Lompat', title: 'Lompat', src: 'lompat', frames: R(14, 94, 2), fps: 16, span: 1.3, note: 'Ancang-ancang, naik, melayang, turun, mendarat.' },
  { name: 'jab', slot: 'Kombo pukulan', title: 'Pukulan 1 (jab)', src: 'pukulan', frames: R(30, 39), fps: 28, span: 1.5, note: 'Pukulan pendek dengan lengkung angin.' },
  { name: 'pukulan2', slot: 'Kombo pukulan', title: 'Pukulan 2', src: 'pukulan', frames: R(39, 47), fps: 28, span: 1.5, note: 'Pukulan lurus dengan percikan.' },
  { name: 'pukulan3', slot: 'Kombo pukulan', title: 'Pukulan 3', src: 'pukulan', frames: R(47, 58), fps: 28, span: 1.5, note: 'Ayunan ke samping.' },
  { name: 'pukulan4', slot: 'Kombo pukulan', title: 'Pukulan 4', src: 'pukulan', frames: R(58, 71), fps: 28, span: 1.5, note: 'Pukulan lurus kedua.' },
  { name: 'pukulan_ledakan', slot: 'Kombo pukulan', title: 'Pukulan ledakan', src: 'pukulan', frames: R(71, 95), fps: 26, span: 2.2, note: 'Pukulan penutup dengan ledakan dan asap.' },
  { name: 'tendangan_depan', slot: 'Kombo tendangan', title: 'Tendangan depan', src: 'tendangan', frames: R(34, 49), fps: 28, span: 1.5, note: 'Kaki lurus ke depan dengan kilatan.' },
  { name: 'tendangan_balik', slot: 'Kombo tendangan', title: 'Tendangan putar balik', src: 'tendangan', frames: R(52, 71), fps: 28, span: 1.6, note: 'Berbalik badan sambil menendang.' },
  { name: 'tendangan_rendah', slot: 'Kombo tendangan', title: 'Tendangan memutar', src: 'tendangan', frames: R(70, 83), fps: 28, span: 1.6, note: 'Tendangan melingkar setinggi pinggang.' },
  { name: 'tendangan_samping', slot: 'Kombo tendangan', title: 'Tendangan samping ledakan', src: 'tendangan', frames: R(82, 95), fps: 26, span: 1.8, note: 'Tendangan penutup dengan ledakan kecil.' },
  { name: 'skill_listrik', slot: 'Skill Q', title: 'Sinar listrik', src: 'listrik', frames: R(8, 86, 2), fps: 22, span: 2.6, note: 'Mengumpulkan listrik lalu menembakkan sinar ke depan.' },
  { name: 'skill_tornado', slot: 'Skill E', title: 'Tendangan tornado', src: 'putaran', frames: R(30, 94, 2), fps: 22, span: 1.8, note: 'Berputar dengan pusaran angin, kena sekeliling.' },
  { name: 'finisher', slot: 'Skill R', title: 'Finisher listrik', src: 'finisher', frames: R(0, 95), fps: 26, span: 2.4, note: 'Aura, pukulan, tendangan, bola energi, ledakan besar.' },
  { name: 'terluka', slot: 'Terluka', title: 'Terluka', src: 'jatuh', frames: R(22, 40), fps: 22, span: 1.2, note: 'Terhuyung setelah terkena serangan.' },
  { name: 'kalah', slot: 'Kalah', title: 'Kalah (berlutut)', src: 'jatuh', frames: R(36, 94, 2), fps: 14, span: 1.3, note: 'Jatuh berlutut dan bertumpu di tanah.' },
  { name: 'bangkit', slot: 'Bangkit', title: 'Bangkit lagi', src: 'jatuh', frames: R(36, 70, 2).reverse(), fps: 16, span: 1.3, note: 'Gerakan berlutut diputar mundur.' },
  { name: 'menang', slot: 'Menang', title: 'Menang', src: 'diam', frames: bounce(R(74, 95, 2)), fps: 9, span: 1.3, loop: true, note: 'Tersenyum sambil menggosok tangan, dari video nyamuk.' }
];

const ANIMS = BARU ? BARU.ANIMS : ANIMS_LAMA;

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 2 ** 31 - 1 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}

function fit(file) { // Samakan menjadi 1280x720 tanpa mengubah bentuk badan; sisi kosong diisi warna tepinya
  const [w, h] = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file]).stdout.toString().trim().split(',').map(Number);
  const nw = Math.round(w * H / h / 2) * 2, l = Math.floor((W - nw) / 4) * 2;
  return nw >= W - 2 ? ',scale=1280:720' : `,scale=${nw}:720,pad=1280:720:${l}:0,format=yuv444p,fillborders=left=${l + 2}:right=${W - nw - l + 2}:mode=smear`;
}

function grab(v, frames) { // Ambil gambar bernomor tertentu dalam satu kali baca
  const dir = v.dir || SRC, names = fs.readdirSync(dir), file = names.find((n) => n === v.id) || names.find((n) => n.includes(v.id) && !n.includes('(1)'));
  if (!file) throw new Error('Tidak ada video ' + v.id);
  const want = [...new Set(frames)].sort((a, b) => a - b);
  if (want.length > 50) return new Map([...grab(v, want.slice(0, 50)), ...grab(v, want.slice(50))]); // Batas panjang filter ffmpeg
  const raw = ff(['-i', path.join(dir, file), '-vf', `select='${want.map((n) => `eq(n,${n})`).join('+')}'` + fit(path.join(dir, file)) + (v.flip ? ',hflip' : ''), '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  if (raw.length !== want.length * W * H * 4) throw new Error('Jumlah gambar tidak cocok');
  return new Map(want.map((n, i) => [n, raw.subarray(i * W * H * 4, (i + 1) * W * H * 4)]));
}

// Hapus latar hijau. Badan dipotong tegas; asap, percikan, dan cahaya menjadi lapisan tembus pandang
function clean(raw) {
  const bg = [0, 1, 2].map((c) => {
    const v = [];
    for (let x = 8; x < W; x += 24) for (const y of [3, 9]) v.push(raw[(y * W + x) * 4 + c]);
    return v.sort((a, b) => a - b)[v.length >> 1];
  });
  const gap = bg[1] - Math.max(bg[0], bg[2]), pure = 0.9 * gap / bg[1];
  const ramp = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
  const im = new Float32Array(W * H * 4), dim = bg[1] < 150;
  for (let i = 0; i < W * H; i++) {
    const p = [raw[i * 4], raw[i * 4 + 1], raw[i * 4 + 2]], m = Math.max(p[0], p[2], 1), spill = p[1] - m;
    if (spill > 26 && spill / p[1] > pure && p[1] < bg[1] + 8) continue; // Latar dan bayangan di lantai
    const solid = spill > 26 ? Math.max(0, Math.min(1, (2.25 - p[1] / m) / 0.5)) : 1;
    const seen = Math.max(0, Math.min(1, spill / gap)), k = Math.max(ramp(m, 85, 120), ramp(p[1], 145, 172));
    if (dim && spill > 8) { // Latar hijau tua: cahaya dan tepi badan dipisahkan dari warna latarnya
      const a = Math.max(0, Math.min(1, p[1] > bg[1] ? (p[2] - bg[2]) / (235 - bg[2]) : 1 - spill / gap)), x = i % W, y = (i - x) / W;
      const fade = Math.max(0, Math.min(1, (Math.min(x, W - 1 - x) - 4) / 60, y / 20));
      if (a < 0.06 || (y > H * 0.86 && p[1] < bg[1] && spill > p[1] * 0.3)) continue; // Termasuk bayangan di lantai
      const c3 = p.map((v, c) => Math.max(0, Math.min(255 * a, v - (1 - a) * bg[c])));
      c3[1] = Math.min(c3[1], Math.max(c3[0], c3[2]) * 1.15);
      for (let c = 0; c < 3; c++) im[i * 4 + c] = c3[c] * fade;
      im[i * 4 + 3] = a * fade;
      continue;
    }
    const light = p.map((v, c) => Math.max(0, v - seen * bg[c]));
    let fx = Math.max(1 - seen, Math.max(...light) / 255);
    fx = fx < 0.1 ? 0 : Math.min(1, (fx - 0.1) / 0.8);
    const a = solid * (1 - k) + fx * k;
    if (a < 0.04) continue;
    const x = i % W, y = (i - x) / W, fade = Math.max(0, Math.min(1, (Math.min(x, W - 1 - x) - 4) / 60, y / 20));
    const g = spill > 26 ? Math.min(p[1], m + 8) : p[1], body = [p[0] * solid, g * solid, p[2] * solid];
    for (let c = 0; c < 3; c++) im[i * 4 + c] = Math.min(255 * a, body[c] * (1 - k) + light[c] * k) * fade;
    im[i * 4 + 3] = a * fade;
  }
  dropSpecks(im);
  return im;
}

// Latar gelap: yang dibuang hanya warna latar yang menyambung ke tepi gambar, supaya rambut dan garis hitam tetap utuh
function cleanDark(raw) {
  const bg = [0, 1, 2].map((c) => {
    const v = [];
    for (let x = 8; x < W; x += 24) for (const y of [3, 9]) v.push(raw[(y * W + x) * 4 + c]);
    for (let y = 8; y < H; y += 24) v.push(raw[(y * W + 12) * 4 + c]);
    return v.sort((a, b) => a - b)[v.length >> 1];
  });
  const far = new Uint8Array(W * H), out = new Uint8Array(W * H), stack = [];
  for (let i = 0; i < W * H; i++) {
    const d = [0, 1, 2].map((c) => raw[i * 4 + c] - bg[c]);
    const shadow = i > W * H * 0.86 && d[0] < 6 && d[1] < 6 && d[2] < 6; // Bayangan di lantai
    far[i] = Math.max(...d.map(Math.abs)) > 8 && !shadow ? 1 : 0;
  }
  const push = (i) => { if (!out[i] && !far[i]) { out[i] = 1; stack.push(i); } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % W;
    if (x > 0) push(i - 1);
    if (x < W - 1) push(i + 1);
    if (i >= W) push(i - W);
    if (i < W * (H - 1)) push(i + W);
  }
  // Cahaya dan jejak gerak condong ke hijau; rambut dan jaket condong ke biru, kulit dan celana ke merah
  const glows = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const r = raw[i * 4], g = raw[i * 4 + 1], b = raw[i * 4 + 2];
    glows[i] = !out[i] && g >= r + 3 && g >= b - 1 ? 1 : 0;
  }
  // Potongan abu-abu yang terpisah dari badan juga jejak gerak, bukan badan
  const label = new Int32Array(W * H), sizes = [0];
  for (let s0 = 0; s0 < W * H; s0++) {
    if (label[s0] || out[s0] || glows[s0]) continue;
    const id = sizes.length;
    let n = 0;
    label[s0] = id; stack.push(s0);
    while (stack.length) {
      const i = stack.pop(), x = i % W;
      n++;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
        if (j < 0 || j >= W * H || label[j] || out[j] || glows[j]) continue;
        label[j] = id; stack.push(j);
      }
    }
    sizes.push(n);
  }
  const main = Math.max(...sizes.slice(0, 50000));
  for (let i = 0; i < W * H; i++) if (label[i] && sizes[label[i]] < main * 0.02) glows[i] = 1;
  const deep = new Uint8Array(W * H).fill(5); // Jarak ke latar, paling jauh 5
  for (let i = 0; i < W * H; i++) if (out[i] || glows[i]) deep[i] = 0;
  for (let k = 1; k < 5; k++) for (let i = W; i < W * (H - 1); i++) {
    if (deep[i] === 5 && [i - 1, i + 1, i - W, i + W].some((j) => deep[j] === k - 1)) deep[i] = k;
  }
  const body = (i) => i >= 0 && i < W * H && !out[i] && !glows[i];
  const inside = (i) => { // Garis hitam di dalam badan diapit warna badan, jadi bukan cahaya
    const reach = (step) => { for (let k = 1; k <= 5; k++) if (body(i + k * step)) return true; return false; };
    return (reach(1) && reach(-1)) || (reach(W) && reach(-W));
  };
  const im = new Float32Array(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    if (out[i]) continue;
    const x = i % W, y = (i - x) / W, p = [raw[i * 4], raw[i * 4 + 1], raw[i * 4 + 2]], top = Math.max(...p);
    let near = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const X = x + dx, Y = y + dy;
      if (X >= 0 && X < W && Y >= 0 && Y < H && out[Y * W + X]) near++;
    }
    const fade = Math.max(0, Math.min(1, (Math.min(x, W - 1 - x) - 4) / 60, y / 20));
    const glow = glows[i] && !(top < 70 && inside(i));
    const a = (glow ? Math.min(1, Math.max(0, top - Math.max(...bg) - 4) / 215) : Math.min(1 - near / 12, Math.max((top - 16) / 34, (deep[i] - 1) / 4))) * fade; // Tepi gelap dihaluskan
    if (a < 0.04) continue;
    for (let c = 0; c < 3; c++) im[i * 4 + c] = glow ? Math.min(255 * a, Math.max(0, p[c] - bg[c]) * fade) : p[c] * a;
    im[i * 4 + 3] = a;
  }
  dropSpecks(im);
  return im;
}

function dropSpecks(im) { // Buang bintik sangat kecil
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
    if (part.length < 10) for (const i of part) im.fill(0, i * 4, i * 4 + 4);
  }
}

// Ukur badan tegak: puncak tanduk, telapak kaki, dan titik tengah dada
function measure(im) {
  let top = H, foot = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (im[(y * W + x) * 4 + 3] < 0.6) continue;
    top = Math.min(top, y); foot = Math.max(foot, y);
  }
  const xs = [], h = foot - top;
  for (let y = Math.round(top + h * 0.15); y < top + h * 0.45; y++) for (let x = 0; x < W; x++) if (im[(y * W + x) * 4 + 3] >= 0.6) xs.push(x);
  xs.sort((a, b) => a - b);
  return { stand: h, foot, x: xs[xs.length >> 1] };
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

const cut = (v, raw) => (v.dark ? cleanDark(raw) : clean(raw));
function sizeOf(v) {
  const size = measure(cut(v, grab(v, [v.stand]).get(v.stand)));
  size.stand *= v.up || 1;
  if (v.x !== undefined) size.x = measure(cut(v, grab(v, [v.x]).get(v.x))).x;
  return size;
}

fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2).filter((n) => n !== '--baru');
for (const a of ANIMS) {
  const v = VIDEOS[a.src], order = [...new Set(a.frames)];
  a.cell = Math.round(CELL * Math.max(1, a.span * 0.95) / 2) * 2;
  a.cols = Math.min(order.length, Math.floor(4000 / a.cell));
  a.seq = a.frames.map((n) => order.indexOf(n)); // Gambar yang dipakai dua kali hanya disimpan sekali
  a.file = path.join(OUT, a.name + '.webp');
  if (only.length && !only.includes(a.name)) continue;
  if (!v.size) v.size = sizeOf(v);
  const pics = grab(v, order), outW = a.cols * a.cell, rows = Math.ceil(order.length / a.cols);
  const out = Buffer.alloc(outW * rows * a.cell * 4), scale = v.size.stand * a.span / (a.cell * BODY);
  order.forEach((n, f) => blit(cut(v, pics.get(n)), out, outW, (f % a.cols) * a.cell, Math.floor(f / a.cols) * a.cell, a.cell, v.size.x - (a.cell / 2) * scale, v.size.foot - a.cell * PIVOT_Y * scale, scale));
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${outW}x${rows * a.cell}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', a.file], out);
  console.log(a.name.padEnd(16), `${order.length} gambar`, Math.round(fs.statSync(a.file).size / 1024) + ' KB', JSON.stringify(v.size));
}

// node tools/build-arka-video.js --game : buat lembar gambar Arka untuk game di assets/game/, gambar layar pilih dan dialog,
// lalu tulis ukurannya ke index.html. res = ketajaman dibanding sel biasa (lebih kecil = hemat memori di HP)
// baru = dari video di arka_baru; drop = turunkan badan yang melayang (sudah melompat di game); x1 = gambar akhir untuk menahan badan tetap di tempat
const GAME = [
  { key: 'a_idle', src: 'kena', baru: true, frames: R(0, 14), span: 1.2 }, // Diputar bolak-balik
  { key: 'a_wait', src: 'diam', frames: R(14, 95, 2), span: 1.3 },
  { key: 'a_walk', src: 'jalan', frames: R(6, 37), span: 1.1 },
  { key: 'a_run', src: 'lari', frames: R(24, 47), span: 1.2 },
  { key: 'a_jump', src: 'lompat', frames: R(14, 94, 2), span: 1.3 },
  { key: 'a_right', src: 'hijau', baru: true, frames: R(28, 37), span: 1.3 },
  { key: 'a_left', src: 'hijau', baru: true, frames: R(37, 44), span: 1.3 },
  { key: 'a_back', src: 'gelap', baru: true, frames: R(44, 59), span: 1.5 },
  { key: 'a_flurry', src: 'gelap', baru: true, frames: R(4, 43), span: 1.4 },
  { key: 'a_claw', src: 'cakar', baru: true, frames: R(48, 69), span: 1.7, res: 0.9 },
  { key: 'a_fly', src: 'hijau', baru: true, frames: R(56, 74), span: 1.4, drop: 130 },
  { key: 'a_slide', src: 'hijau', baru: true, frames: R(76, 100), span: 1.4 },
  { key: 'a_palm', src: 'dorong', baru: true, frames: R(36, 120, 2), span: 1.3 },
  { key: 'a_claws', src: 'cakar', baru: true, frames: R(44, 134, 2), span: 1.7, res: 0.8 },
  { key: 'a_storm', src: 'area', baru: true, frames: R(80, 172, 2), span: 1.7, res: 0.75, fadeTop: 130 }, // Petir menyentuh tanah di gambar 11
  { key: 'a_hurt', src: 'kena', baru: true, frames: R(24, 52), span: 1.3, x1: 52 },
  { key: 'a_defeat', src: 'jatuh', frames: R(36, 94, 2), span: 1.3 },
  { key: 'a_win', src: 'menang', baru: true, frames: R(28, 95, 2), span: 1.2 } // Sekali putar, lalu pose akhirnya
];
if (process.argv.includes('--game')) {
  const CELL_GAME = 320, BODY_GAME = 0.69, moves = {}, ASSETS = path.join(__dirname, '..', 'assets', 'game');
  let total = 0;
  const game = path.join(__dirname, '..', 'index.html'), mark = /\/\*A_MOVES\*\/(.*?)\/\*END_A\*\//s;
  const old = new Function('return ' + fs.readFileSync(game, 'utf8').match(mark)[1])();
  for (const k in old) if (!GAME.some((a) => a.key === k)) moves[k] = old[k]; // Petir dari tools/build-petir.js
  const keys = only.filter((n) => n !== '--game'); // --game a_idle a_claw : hanya membuat ulang yang disebut
  for (const a of GAME) {
    if (keys.length && !keys.includes(a.key)) { moves[a.key] = old[a.key]; continue; }
    const v = (a.baru ? NEW.VIDEOS : VIDEOS)[a.src];
    if (!v.size) v.size = sizeOf(v);
    const last = a.x1 === undefined ? v.size.x : measure(cut(v, grab(v, [a.x1]).get(a.x1))).x;
    const cell = Math.round(CELL_GAME * (a.res || 1) * Math.max(1, a.span * 0.95) / 2) * 2, n = a.frames.length, cols0 = Math.min(n, Math.floor(4000 / cell));
    const pics = grab(v, a.frames), w0 = cols0 * cell, raw = Buffer.alloc(w0 * Math.ceil(n / cols0) * cell * 4), scale = v.size.stand * a.span / (cell * BODY_GAME);
    a.frames.forEach((fr, f) => {
      const im = cut(v, pics.get(fr)), cx = v.size.x + (last - v.size.x) * f / (n - 1);
      if (a.fadeTop) for (let i = 0; i < a.fadeTop * W * 4; i++) im[i] *= Math.floor(i / (W * 4)) / a.fadeTop;
      blit(im, raw, w0, (f % cols0) * cell, Math.floor(f / cols0) * cell, cell, cx - (cell / 2) * scale, v.size.foot - (a.drop || 0) - cell * PIVOT_Y * scale, scale);
    });
    let l = cell, r = 0, t = cell, b = 0;
    for (let f = 0; f < n; f++) for (let y = 0; y < cell; y++) for (let x = 0; x < cell; x++) {
      if (raw[((Math.floor(f / cols0) * cell + y) * w0 + (f % cols0) * cell + x) * 4 + 3] < 12) continue;
      l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
    }
    const w = r - l + 1, h = b - t + 1, cols = Math.min(n, Math.floor(4000 / w)), W2 = w * cols, H2 = h * Math.ceil(n / cols);
    const out = Buffer.alloc(W2 * H2 * 4);
    for (let f = 0; f < n; f++) for (let y = 0; y < h; y++) {
      const from = ((Math.floor(f / cols0) * cell + t + y) * w0 + (f % cols0) * cell + l) * 4;
      raw.copy(out, ((Math.floor(f / cols) * h + y) * W2 + (f % cols) * w) * 4, from, from + w * 4);
    }
    const file = path.join(ASSETS, a.key + '.webp');
    ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W2}x${H2}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', file], out);
    const u = a.span / cell, q = (x) => +x.toFixed(4);
    moves[a.key] = [n, cols, w, h, q((l - cell / 2) * u), q((t - cell * PIVOT_Y) * u), +u.toFixed(6)];
    total += W2 * H2 * 4;
    if (a.key === 'a_idle') { // Letak kepala di gambar pertama, untuk potret di HUD
      let top = h;
      const xs = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (out[(y * W2 + x) * 4 + 3] > 150) top = Math.min(top, y);
      for (let y = top; y < top + h * 0.12; y++) for (let x = 0; x < w; x++) if (out[(y * W2 + x) * 4 + 3] > 150) xs.push(x);
      xs.sort((p, q2) => p - q2);
      console.log('potret', JSON.stringify([0, q(xs[xs.length >> 1] / w), q((top + h * 0.085) / h), q(h * 0.085 / w)]));
    }
    console.log(a.key.padEnd(11), `${n} gambar ${W2}x${H2}`, Math.round(fs.statSync(file).size / 1024) + ' KB', (W2 * H2 * 4 / 1048576).toFixed(0) + ' MB memori');
  }
  console.log('Jumlah memori', (total / 1048576).toFixed(0) + ' MB');

  // Gambar dari lembar model: setengah badan tersenyum (depan) dan serius (samping kanan) untuk dialog
  const SHEET = path.join(__dirname, '..', 'karakter_baru', 'karakter3', 'gambar', 'Arka.jpg');
  const key = 'chromakey=0x1ee81a:0.17:0.06,despill=type=green:mix=0.6:expand=0.1,format=rgba';
  ff(['-i', SHEET, '-vf', `crop=600:600:140:105,${key},scale=460:460`, '-c:v', 'libwebp', '-quality', '88', path.join(ASSETS, 'talk_a_smile.webp')]);
  ff(['-i', SHEET, '-vf', `crop=600:600:1420:105,${key},scale=460:460`, '-c:v', 'libwebp', '-quality', '88', path.join(ASSETS, 'talk_a_serious.webp')]);

  const html = fs.readFileSync(game, 'utf8');
  if (!mark.test(html)) throw new Error('Penanda A_MOVES tidak ada di index.html');
  const rows = Object.entries(moves).map(([k, v]) => `        ${k}: [${v.join(', ')}]`).join(',\n');
  fs.writeFileSync(game, html.replace(mark, () => ('/*A_MOVES*/{\n' + rows + '\n      }/*END_A*/').replace(/\n/g, html.includes('\r\n') ? '\r\n' : '\n')));
  process.exit(0);
}

if (BARU) for (const a of ANIMS_LAMA) { // Versi yang sekarang, ditaruh setelah versi baru di kelompok yang sama
  if (!BARU.SEKARANG.includes(a.name)) continue;
  const cell = Math.round(CELL * Math.max(1, a.span * 0.95) / 2) * 2, order = [...new Set(a.frames)];
  const at = ANIMS.reduce((last, b, i) => (b.slot === a.slot ? i : last), ANIMS.length - 1);
  ANIMS.splice(at + 1, 0, { ...a, title: a.title + ' (sekarang)', cell, cols: Math.min(order.length, Math.floor(4000 / cell)), seq: a.frames.map((n) => order.indexOf(n)), file: path.join(OLD, a.name + '.webp') });
}
const data = ANIMS.filter((a) => fs.existsSync(a.file)).map(({ name, slot, title, note, fps, span, loop, cell, cols, seq, file }) => ({
  name, title: `${slot}: ${title}`, note, fps, span, loop, bag: false, cell, cols, seq, src: 'data:image/webp;base64,' + fs.readFileSync(file).toString('base64')
}));
const page = fs.readFileSync(path.join(__dirname, 'preview-fighter.html'), 'utf8')
  .replace(/Pratinjau Animasi Petarung Kampus/g, BARU ? 'Pratinjau Animasi Arka Baru' : 'Pratinjau Animasi Arka')
  .replace(", ${a.bag ? 'memakai tas' : 'tanpa tas'}", '')
  .replace('/*DATA*/[]', () => JSON.stringify(data));
const pageName = BARU ? 'pratinjau_arka_baru.html' : 'pratinjau_arka.html';
fs.writeFileSync(path.join(OUT, pageName), page);
console.log(pageName, (page.length / 1048576).toFixed(1) + ' MB');
