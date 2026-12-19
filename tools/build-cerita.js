// Mengolah gambar cerita di karakter_baru/upgrade/cerita/ menjadi adegan dan potret boss di assets/game/.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-cerita.js [adegan] [potret]
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'karakter_baru', 'upgrade', 'cerita'), OUT = path.join(ROOT, 'assets', 'game');
const want = (k) => process.argv.length < 3 || process.argv.slice(2).includes(k);
function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const find = (start) => {
  const f = fs.readdirSync(SRC).find((n) => n.startsWith(start));
  if (!f) throw new Error('Gambar sumber tidak ditemukan: ' + start);
  return path.join(SRC, f);
};
const report = (name) => console.log(name.padEnd(20), Math.round(fs.statSync(path.join(OUT, name + '.webp')).size / 1024) + ' KB');

// ---------- Adegan 16:9 ----------
const SCENES = { cerita_1: 'Guardians_sealing', cerita_2: 'Monsters_emerge_', cerita_3: 'Spirits_rising', cerita_4: 'Glowing_crystal' };
const W = 2752, H = 1536;

// Tulisan kecil di papan program studi dan logo rusak digambar AI: papan dipolos, logo diganti logo asli
function fixCampus(px) {
  // [kiri, kanan, atas, bawah, warna]
  for (const [x0, x1, y0, y1, color] of [[2556, 2708, 625, 660, [176, 54, 56]], [2556, 2708, 660, 704, [96, 146, 62]], [2556, 2708, 704, 744, [212, 124, 44]], [2556, 2708, 744, 786, [52, 100, 160]], [1462, 1536, 756, 786, [236, 222, 200]]]) {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) for (let c = 0; c < 3; c++) px[(y * W + x) * 3 + c] = color[c];
  }
  const n = 108, cx = 1840, cy = 673;
  const logo = ff(['-i', path.join(ROOT, 'assets', 'Logo SYS.png'), '-vf', `scale=${n}:${n}:flags=lanczos`, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const o = (y * n + x) * 4, i = ((cy - n / 2 + y) * W + cx - n / 2 + x) * 3, a = logo[o + 3] / 255;
    for (let c = 0; c < 3; c++) px[i + c] = px[i + c] * (1 - a) + logo[o + c] * [0.95, 0.88, 0.8][c] * a; // Sedikit hangat, seperti cahaya paginya
  }
}
if (want('adegan')) for (const [name, start] of Object.entries(SCENES)) {
  const px = ff(['-i', find(start), '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);
  if (name === 'cerita_3') fixCampus(px);
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-i', '-', '-vf', 'scale=1280:720:force_original_aspect_ratio=increase:flags=lanczos,crop=1280:720',
    '-c:v', 'libwebp', '-quality', '80', '-compression_level', '6', path.join(OUT, name + '.webp')], px);
  report(name);
}

// ---------- Potret boss: semua disimpan menghadap kanan, seperti potret lain, lalu dicerminkan di game ----------
const PW = 560, PH = 520;
// crop: [lebar, tinggi, x, y] di gambar sumber
const PORTRAITS = [
  ['talk_penjaga_sadar', 'Raja Sadar', [1340, 1244, 801, 0], true],
  ['talk_raja_bara', 'Demon_king', [1420, 1318, 511, 0], false],
  ['talk_penjaga_marah', 'Raja Dirasui', [603, 560, 344, 0], true, "select='between(n,19,65)*not(mod(n-19,2))'"] // Gambar 19 dan 66 hampir sama, jadi putarannya mulus
];
function cutGreen(px, at) {
  const size = PW * PH * 4, end = at + size, mean = [0, 0, 0];
  for (let y = 60; y < 100; y++) for (let x = 4; x < 24; x++) for (let c = 0; c < 3; c++) mean[c] += px[at + (y * PW + x) * 4 + c] / 800;
  const K = mean[1] - Math.max(mean[0], mean[2]);
  for (let o = at; o < end; o += 4) {
    const r = px[o], g = px[o + 1], b = px[o + 2], key = g - Math.max(r, b);
    let a = key < 36 ? 1 : 1 - (key - 36) / (K * 0.86 - 36);
    a = a < 0.06 ? 0 : Math.min(1, a);
    const y = ((o - at) / 4 / PW) | 0;
    const un = (v, c) => (a ? Math.max(0, Math.min(255, (v - (1 - a) * mean[c]) / a)) : 0);
    const R = un(r, 0), B = un(b, 2);
    px[o] = R; px[o + 2] = B; px[o + 1] = Math.min(un(g, 1), Math.max(R, B) + 14);
    px[o + 3] = Math.round(a * 255 * Math.min(1, y / 10)); // Ujung tanduk yang menyentuh tepi atas dihaluskan
  }
}
if (want('potret')) for (const [name, start, [w, h, x, y], flip, pick] of PORTRAITS) {
  const px = ff(['-i', find(start), '-vf', `${pick ? pick + ',' : ''}crop=${w}:${h}:${x}:${y},scale=${PW}:${PH}:flags=lanczos${flip ? ',hflip' : ''}`,
    '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  for (let at = 0; at < px.length; at += PW * PH * 4) cutGreen(px, at);
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${PW}x${PH}`, '-r', '12', '-i', '-', ...(pick ? ['-vf', 'scale=452:420:flags=lanczos'] : []), '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-quality', pick ? '50' : '88', '-compression_level', '6', '-loop', '0',
    path.join(OUT, name + '.webp')], px);
  report(name);
}
