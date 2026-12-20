// Langkah 2: node tools/sheet-stage2/pasang.js [nama monster ...]
// Menyusun potongan dari cocok.js menjadi assets/game/m2_<monster>_<gerakan>.webp dan menulis ukurannya ke S2_MOVES di index.html
const fs = require('fs'), path = require('path'), { ff } = require('./latar.js');
const ROOT = path.join(__dirname, '..', '..'), TMP = path.join(require('os').tmpdir(), 'stikom-sheet');
const R = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// tall = tinggi badan dibanding lebar sel (drawW x 1.29), px = tinggi badan di file, minZ = ukuran terkecil yang dipercaya,
// fallZ = ukuran tetap saat roboh, moves = nomor gambar yang dipakai; yang keliru (dua pedang, senjata hilang) dilewati
const MONSTER = {
  imp: { tall: 0.66, px: 124, minZ: 0.3, fallZ: 0.308, moves: { diam: R(0, 8), jalan: R(0, 7), serang: [2, 3, 5, 6, 7, 8, 9, 10, 11, 13], terluka: [1, 2, 3, 4, 6], kalah: [0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 14, 15, 16] } },
  brute: { tall: 0.66, px: 160, minZ: 0.36, fallZ: 0.372, moves: { diam: R(0, 8), jalan: R(0, 9), serang: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], terluka: R(1, 6), kalah: [0, 1, 2, 3, ...R(5, 15)] } },
  ogre: { tall: 0.7, px: 236, minZ: 0.36, fallZ: 0.376, moves: { diam: R(0, 8), jalan: [1, 2, 6, 7, 8], serang: R(2, 11), terluka: R(1, 6), kalah: [0, 1, 2, 4, 5, 10, 11, 12, 14, 15] } },
  kelelawar: { tall: 0.63, px: 124, minZ: 0.34, fallZ: 0.49, fly: true, moves: { terbang: [0, 1, 2, 3, 4, ...R(6, 14)], serang: [1, 3, 5, 6, 7, 9, 10, 11, 12, 14], terluka: R(1, 6), kalah: R(0, 8) } },
  golem: { tall: 0.71, px: 285, minZ: 0.32, moves: { diam: R(0, 8), jalan: R(0, 7), tebas: [2, 4, 5, 6, 7, 8, 9, 10, 11], hantam: [2, 3, 5, 6, 7, 8, 9, 10, 11], merapal: R(1, 9), berubah: [0, 1, 4, 5, 6, 7, 10, 11, 13, 14] } },
  titan: { tall: 0.715, px: 330, minZ: 0.29, fallZ: 0.304, moves: { diam: [0, 3, 5, 6, 7, 8, 10, 12], jalan: [0, 1, 2, 3, 4, 6, 7, 8, 9, 11, 12], tebas: [3, 4, 7, 8, 9, 10, 11, 12], hantam: [2, 3, 5, 6, 7, 8, 9, 10, 11], sinar: [1, 2, 3, 4], merapal: R(1, 8), kalah: [0, 2, 3, 5, 6, 7, ...R(9, 15)] } }
};

function build(m, moves) {
  const C = MONSTER[m], { refH, frames } = JSON.parse(fs.readFileSync(path.join(TMP, m + '.json'))), cell = C.px / C.tall;
  for (const [name, use] of Object.entries(C.moves)) {
    const all = frames[name], fall = name === 'kalah';
    const size = all.map(({ head, hip }) => (fall && C.fallZ) || (head[0] > 0.9 && head[1] >= C.minZ ? head[1] : hip[0] > 0.95 && hip[1] >= C.minZ ? hip[1] : 0));
    const zoom = size.map((v, i) => { // Yang tidak terukur mengikuti tetangganya
      if (v) return C.px / (refH * v);
      let l = i, r = i;
      while (l >= 0 && !size[l]) l--;
      while (r < size.length && !size[r]) r++;
      return C.px / (refH * (l < 0 ? size[r] : r >= size.length ? size[l] : size[l] + (size[r] - size[l]) * (i - l) / (r - l)));
    });
    let held = null; // Titik pegang terakhir yang cocok: pinggul, atau kepala untuk yang terbang
    const pics = use.map((i) => {
      const f = all[i], k = zoom[i], spot = C.fly ? f.head : f.hip, z = C.px / (refH * k), limp = C.fly && fall && i > 2;
      let ax;
      if (limp) ax = f.w * 0.72;
      else if (spot[0] > (C.fly ? 0.85 : 0.72) && Math.abs(spot[1] / z - 1) < 0.12) { ax = spot[2]; held = ax * k; }
      else ax = held === null ? f.w / 2 : Math.min(f.w * 0.8, held / k);
      const w = Math.round(f.w * k), h = Math.round(f.h * k), x = Math.round((C.fly ? 0.25 * C.px : 0) - ax * k);
      let y = Math.round(8 * k) - h; // Telapak kaki di garis nol; 8 = tepi kosong dari cocok.js
      if (C.fly) {
        const air = Math.round(-0.4135 * cell - (limp ? f.h * 0.5 : f.head[3]) * k);
        y = fall ? Math.round(air + (y - air) * Math.min(1, i / 6)) : air;
      }
      const src = fs.readFileSync(path.join(TMP, m, `${name}_${i}.raw`));
      if (m === 'brute') for (let o = 0; o < src.length; o += 4) { // Cahaya jingga di atas latar hijau menjadi zaitun
        const r = src[o], g = src[o + 1];
        if (r >= 238 || src[o + 2] >= r * 0.45 || g <= r * 0.62) continue;
        src[o + 3] *= 1 - 0.75 * Math.min(1, (g / r - 0.62) / 0.25);
        src[o + 1] = r * 0.4;
      }
      return { f, k, w, h, x, y, src };
    });
    const x0 = Math.min(...pics.map((p) => p.x)), y0 = Math.min(...pics.map((p) => p.y));
    const w = Math.max(...pics.map((p) => p.x + p.w)) - x0, h = Math.max(...pics.map((p) => p.y + p.h)) - y0;
    const cols = Math.min(pics.length, Math.floor(4000 / w)), W = w * cols, H = h * Math.ceil(pics.length / cols), out = Buffer.alloc(W * H * 4);
    pics.forEach((p, n) => {
      const ox = (n % cols) * w + p.x - x0, oy = Math.floor(n / cols) * h + p.y - y0;
      for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
        let r = 0, g = 0, b = 0, a = 0, c = 0;
        const x1 = Math.min(p.f.w, (x + 1) / p.k), y1 = Math.min(p.f.h, (y + 1) / p.k);
        for (let v = Math.floor(y / p.k); v < y1; v++) for (let u = Math.floor(x / p.k); u < x1; u++) {
          const j = (v * p.f.w + u) * 4, t = p.src[j + 3];
          r += p.src[j] * t; g += p.src[j + 1] * t; b += p.src[j + 2] * t; a += t; c++;
        }
        if (!a) continue;
        const o = ((oy + y) * W + ox + x) * 4;
        out[o] = r / a; out[o + 1] = g / a; out[o + 2] = b / a; out[o + 3] = a / c;
      }
    });
    const key = `m2_${m}_${name}`, file = path.join(ROOT, 'assets', 'game', key + '.webp');
    ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', '84', '-compression_level', '6', file], out);
    const q = (v) => +v.toFixed(4);
    moves[key] = [pics.length, cols, w, h, q(x0 / cell), q(y0 / cell), +(1 / cell).toFixed(6)];
    const p = pics[0], face = name === 'diam' ? ` potret [0, ${q((p.x - x0 + p.f.head[2] * p.k) / w)}, ${q((p.y - y0 + p.f.head[3] * p.k) / h)}]` : '';
    console.log(key.padEnd(22), `${pics.length} gambar ${W}x${H}`, Math.round(fs.statSync(file).size / 1024) + ' KB', (W * H * 4 / 1048576).toFixed(1) + ' MB' + face);
  }
}

const game = path.join(ROOT, 'index.html'), mark = /\/\*S2_MOVES\*\/(.*?)\/\*END_S2\*\//s;
const moves = new Function('return ' + fs.readFileSync(game, 'utf8').match(mark)[1])();
for (const m of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(MONSTER)) build(m, moves);
const html = fs.readFileSync(game, 'utf8'), nl = html.includes('\r\n') ? '\r\n' : '\n';
const rows = Object.entries(moves).map(([k, v]) => `        ${k}: [${v.join(', ')}]`).join(',' + nl);
fs.writeFileSync(game, html.replace(mark, () => `/*S2_MOVES*/{${nl}${rows}${nl}      }/*END_S2*/`));
