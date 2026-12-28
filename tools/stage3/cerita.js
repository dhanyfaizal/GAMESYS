// Gambar cerita Stage 3: adegan 16:9 dan potret Panglima Besi (sumber dari Flow, latar magenta).
// Jalankan dari folder proyek: node tools/stage3/cerita.js
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), SRC = path.join(ROOT, 'karakter_baru', 'upgrade', 'stage3', 'cerita'), OUT = path.join(ROOT, 'assets', 'game');
function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const report = (n) => console.log(n.padEnd(22), Math.round(fs.statSync(path.join(OUT, n + '.webp')).size / 1024) + ' KB');

for (const [name, src] of [['cerita_5', 'cerita_5_1'], ['cerita_6', 'cerita_6_2'], ['cerita_7', 'cerita_7_1']]) {
  ff(['-i', path.join(SRC, src + '.jpg'), '-vf', 'scale=1280:720:force_original_aspect_ratio=increase:flags=lanczos,crop=1280:720', '-c:v', 'libwebp', '-quality', '80', '-compression_level', '6', path.join(OUT, name + '.webp')]);
  report(name);
}

// Potret menghadap kanan, lalu dicerminkan di game. x: tepi kiri potongan di gambar sumber
const PW = 560, PH = 520, CW = 896, CH = 832;
for (const [name, src, x] of [['talk_panglima', 'marah_2', 246], ['talk_panglima_sadar', 'sadar_1', 222]]) {
  const px = ff(['-i', path.join(SRC, src + '.jpg'), '-vf', `pad=iw:${CH}:0:${CH}-ih:0xFF00FF,crop=${CW}:${CH}:${x}:0,scale=${PW}:${PH}:flags=lanczos`, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  for (let o = 0; o < px.length; o += 4) {
    const r = px[o], g = px[o + 1], b = px[o + 2], key = Math.min(r, b) - g;
    let a = key < 30 ? 1 : 1 - (key - 30) / 180;
    a = a < 0.08 ? 0 : a;
    const un = (v, m) => (a ? Math.max(0, Math.min(255, (v - (1 - a) * m) / a)) : 0);
    let R = un(r, 255), G = un(g, 0), B = un(b, 255);
    B = Math.min(B, G + 26); // Sisa magenta di tepi
    if (a < 1) R = Math.min(R, G + 40);
    const light = (v) => 255 * Math.pow(v / 255, 0.86); // Sedikit lebih terang supaya terbaca di arena gelap
    px[o] = light(R); px[o + 1] = light(G); px[o + 2] = light(B); px[o + 3] = Math.round(a * 255);
  }
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${PW}x${PH}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-quality', '88', '-compression_level', '6', path.join(OUT, name + '.webp')], px);
  report(name);
}
