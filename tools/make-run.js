// Menyusun siklus lari 8 frame dari assets/run1.jpg - run8.jpg (1024x1024, latar hijau).
// Frame 4-7 hasil generator selalu menaruh kaki dekat di depan. Di sini badan dan kaki dari
// gambar yang cocok digabung, lalu terang-gelap kedua kakinya ditukar agar langkahnya bergantian.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'referensi_lari', 'hasil');
const S = 1024, OX = 130, OY = 424; // Koordinat poligon dihitung dari titik (OX, OY)
fs.mkdirSync(OUT, { recursive: true });

function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 29 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
const RAW = ['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${S}x${S}`];

// Gambar -> RGBA tanpa latar hijau
function load(n) {
  const px = ff(['-i', path.join(ROOT, 'assets', `run${n}.jpg`), '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i], g = px[i + 1], b = px[i + 2], key = g - Math.max(r, b);
    let a = key < 16 ? 1 : 1 - (key - 4) / 200;
    a = a < 0.16 ? 0 : Math.min(1, a);
    if (!a) { px[i + 3] = 0; continue; }
    const un = (c, bg) => Math.max(0, Math.min(255, (c - (1 - a) * bg) / a));
    const R = un(r, 32), B = un(b, 14);
    px[i] = R; px[i + 1] = Math.min(un(g, 240), Math.max(R, B) + 16); px[i + 2] = B; px[i + 3] = a * 255;
  }
  return px;
}
const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
// Kaki depan digelapkan (menjadi jauh), kaki belakang diterangkan (menjadi dekat)
function swapLegs(px, front, rears) {
  const o = Buffer.from(px);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4, u = x - OX, v = y - OY;
    if (!px[i + 3]) continue;
    const k = inside(front, u, v) ? 0.72 : rears.some((p) => inside(p, u, v)) ? 1.2 : 1;
    if (k !== 1) for (let c = 0; c < 3; c++) o[i + c] = Math.min(255, px[i + c] * k);
  }
  return o;
}
// pick(u, v) memilih gambar sumber untuk tiap titik: [gambar, geser x, geser y] atau null
function compose(pick) {
  const o = Buffer.alloc(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const s = pick(x - OX, y - OY);
    if (!s) continue;
    const X = x - s[1], Y = y - s[2];
    if (X < 0 || Y < 0 || X >= S || Y >= S) continue;
    s[0].copy(o, (y * S + x) * 4, (Y * S + X) * 4, (Y * S + X) * 4 + 4);
  }
  return o;
}
const shift = (px, dx, dy) => compose(() => [px, dx, dy]);

const r = [null, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => n && load(n));

const legs2 = swapLegs(r[2],
  [[330, 148], [470, 148], [525, 250], [525, 330], [500, 395], [525, 535], [365, 535], [383, 440], [396, 350], [415, 265], [380, 215]],
  [[[332, 162], [380, 215], [415, 265], [396, 350], [330, 378], [210, 388], [190, 458], [130, 458], [130, 308], [262, 288], [302, 288]]]);
const legs5 = swapLegs(r[5],
  [[325, 148], [475, 148], [535, 290], [565, 380], [685, 440], [685, 540], [515, 540], [440, 350], [398, 250], [372, 210]],
  [[[322, 162], [372, 210], [398, 250], [355, 358], [260, 348], [140, 335], [110, 388], [40, 388], [45, 225], [90, 225], [232, 240], [300, 250]]]);
const legs7 = swapLegs(r[7],
  [[328, 148], [445, 148], [432, 215], [418, 290], [402, 345], [400, 385], [388, 455], [448, 500], [448, 525], [305, 525], [315, 400], [305, 330], [328, 300]],
  [[[445, 148], [500, 138], [550, 250], [505, 310], [402, 340], [418, 290], [432, 215]], [[275, 278], [326, 278], [305, 330], [318, 418], [275, 418]]]);
const legs8 = swapLegs(r[8],
  [[320, 160], [400, 120], [480, 100], [615, 150], [610, 240], [575, 305], [565, 465], [415, 445], [415, 370], [470, 300], [480, 222], [400, 205], [355, 192]],
  [[[305, 155], [355, 192], [405, 206], [350, 355], [245, 420], [240, 530], [105, 445], [105, 395], [200, 300], [240, 278]]]);

const D8 = [11, -16]; // Menyamakan letak gesper ikat pinggang gambar 8 dengan gambar 5
const frames = [
  r[1],
  r[2],
  r[3],
  // 4: badan gambar 5, kaki gambar 8
  compose((u, v) => {
    if (v < 35 || (u < 292 && v < 140)) return [r[5], 0, 0];
    if (u - D8[0] < 292 && v - D8[1] < 148) return null;
    return [legs8, ...D8];
  }),
  legs5,
  // 6: badan gambar 7, kaki gambar 2
  compose((u, v) => (v < 148 ? (u > 474 && v > 118 ? null : [r[7], 0, 0]) : (u < 303 && v < 168) || (u > 470 && v < 164) ? null : [legs2, 0, 0])),
  legs7,
  r[8]
];

// Samakan telapak terbawah ke satu garis; tolakan (frame 4 dan 8) sedikit terangkat
const GROUND = 955, LIFT = [0, 0, 0, 14, 0, 0, 0, 14], DX = [0, 0, 0, 0, 0, 0, 0, 11];
const aligned = frames.map((f, i) => {
  let foot = 0;
  for (let y = S - 1; y > 0 && !foot; y--) {
    let c = 0;
    for (let x = 0; x < S; x++) if (f[(y * S + x) * 4 + 3] > 200) c++;
    if (c > 12) foot = y;
  }
  return shift(f, DX[i], GROUND - foot - LIFT[i]);
});
aligned.forEach((f, i) => ff([...RAW, '-i', '-', path.join(OUT, `lari_${i + 1}.png`)], f));

function gif(name, list, fps) {
  ff(['-f', 'lavfi', '-i', `color=0xcfe3ec:s=${S}x${S}:r=${fps}`, ...RAW, '-framerate', String(fps), '-i', '-',
    '-filter_complex', '[0][1]overlay=shortest=1,scale=420:420:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse',
    '-loop', '0', path.join(OUT, name)], Buffer.concat(list));
}
gif('A_urutan_asli.gif', r.slice(1), 12);
gif('B_empat_gambar_1238.gif', [aligned[0], aligned[1], aligned[2], aligned[7]], 12);
gif('C_delapan_diperbaiki.gif', aligned, 12);
console.log('selesai: ' + OUT);
