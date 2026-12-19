// Mengolah gambar dan video di karakter_baru/upgrade/prasasti/ menjadi bonus stage.
// Hasil: assets/game/s9_*.webp, ukurannya ditulis ke PRASASTI di index.html.
// Butuh Node.js dan ffmpeg. Jalankan dari folder proyek: node tools/build-bonus.js [latar] [prasasti]
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'karakter_baru', 'upgrade', 'prasasti'), OUT = path.join(ROOT, 'assets', 'game');
const only = process.argv.slice(2), wanted = (n) => !only.length || only.includes(n);
const VW = 1280, VH = 720; // Ukuran video
const find = (part) => {
  const f = fs.readdirSync(SRC).find((n) => n.includes(part));
  if (!f) throw new Error('File tidak ada: ' + part);
  return path.join(SRC, f);
};
function ff(args, input) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 2 ** 31 - 1 });
  if (r.status !== 0) throw new Error(r.stderr ? r.stderr.toString() : String(r.error));
  return r.stdout;
}
function encode(name, buf, w, h, q = 84) {
  const file = path.join(OUT, name + '.webp');
  ff(['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-i', '-', '-c:v', 'libwebp', '-pix_fmt', 'bgra', '-quality', String(q), '-compression_level', '5', file], buf);
  console.log(name.padEnd(18), `${w}x${h}`, Math.round(fs.statSync(file).size / 1024) + ' KB', (w * h * 4 / 1048576).toFixed(1) + ' MB memori');
}

// Hijau menjadi tembus pandang; hasilnya RGBA biasa. Debu kehijauan ikut dibuang
function clean(raw, W, H, bg = [8, 245, 16]) {
  const out = Buffer.alloc(W * H * 4), gap = bg[1] - Math.max(bg[0], bg[2]);
  for (let i = 0; i < W * H; i++) {
    const o = i * 4, r = raw[o], g = raw[o + 1], b = raw[o + 2], m = Math.max(r, b), spill = g - m;
    if (spill <= 8) { out[o] = r; out[o + 1] = g; out[o + 2] = b; out[o + 3] = 255; continue; }
    let a = 1 - spill / (gap * 0.62); // Campuran hijau lebih dari 62% dianggap latar
    if (a <= 0.03) continue;
    a = Math.min(1, a * 1.1);
    const seen = spill / gap;
    const un = (v, c) => Math.max(0, Math.min(255, (v - seen * bg[c]) / Math.max(0.2, 1 - seen)));
    const B = un(b, 2), R = Math.max(un(r, 0), B * 0.86); // Sisa hijau pada cahaya dibuat ungu, bukan kebiruan
    out[o] = R; out[o + 1] = Math.min(un(g, 1), (R + B) * 0.46); out[o + 2] = B; out[o + 3] = Math.round(a * 255);
  }
  return out;
}

// Perkecil potongan (x, y, w, h) dengan rata-rata area, warna dikali alfa
function shrink(src, W, H, x, y, w, h, scale) {
  const ow = Math.round(w * scale), oh = Math.round(h * scale), out = Buffer.alloc(ow * oh * 4), step = 1 / scale;
  for (let v = 0; v < oh; v++) for (let u = 0; u < ow; u++) {
    const x0 = x + u * step, x1 = x0 + step, y0 = y + v * step, y1 = y0 + step, s = [0, 0, 0, 0];
    let area = 0;
    for (let yy = Math.floor(y0); yy < y1; yy++) for (let xx = Math.floor(x0); xx < x1; xx++) {
      const k = (Math.min(x1, xx + 1) - Math.max(x0, xx)) * (Math.min(y1, yy + 1) - Math.max(y0, yy));
      area += k;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const o = (yy * W + xx) * 4, a = src[o + 3] * k;
      s[0] += src[o] * a; s[1] += src[o + 1] * a; s[2] += src[o + 2] * a; s[3] += a;
    }
    if (s[3] <= 0) continue;
    const o = (v * ow + u) * 4;
    for (let c = 0; c < 3; c++) out[o + c] = Math.round(s[c] / s[3]);
    out[o + 3] = Math.round(s[3] / area);
  }
  return { buf: out, w: ow, h: oh };
}

// ---------- Latar berlapis. from = baris sumber (skala 1080) yang menjadi baris pertama hasil ----------
if (wanted('latar')) {
  const layer = (name, part, { from = 0, h = 1080, key = true } = {}) => {
    const raw = ff(['-i', find(part), '-vf', 'scale=1920:1080:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']);
    const px = key ? clean(raw, 1920, 1080, [0, 255, 0]) : raw, out = Buffer.alloc(1920 * h * 4);
    for (let y = 0; y < h; y++) if (y + from >= 0 && y + from < 1080) px.copy(out, y * 1920 * 4, (y + from) * 1920 * 4, (y + from + 1) * 1920 * 4);
    encode(name, out, 1920, h);
  };
  layer('s9_sky', 'temple_cavern', { key: false });
  layer('s9_mid_a', 'middle_layer');
  layer('s9_ground', 'temple_flo', { from: 560, h: 320 }); // Jalur batu pas di bawah kaki hero
  layer('s9_fg_top', 'Cave_ceiling', { from: 130, h: 430 });
  layer('s9_fg_bottom', 'foreground_layer', { from: 645, h: 435 });
}

// ---------- Prasasti ----------
if (wanted('prasasti')) {
  // Titik tengah dan alas di video, batas baris blok (atas, tengah, bawah), tepi kanan tiang
  const CX = 639, BASE = 680, ROWS = [[470, 688], [333, 470], [120, 333]], EDGE = 701, SHOW = 0.62, HALF = 0.5;
  const BOX = { x: 374, y: 36, w: 530, h: 652 };
  // calm = gambar tenang setelah retak 1 dan 2; hits = gambar ledakan tiap tahap (kepalan dan benda terbang dilewati)
  const BLOCKS = [
    { name: 'bawah', src: 'e1d25848', calm: [18, 44], hits: [[6, 8, 10, 12, 15, 19], [26, 28, 30, 33, 37, 42], [50, 52, 54, 56, 58, 60, 63, 66, 70, 74, 79]] },
    { name: 'tengah', src: '21a1f779', calm: [28, 60], hits: [[8, 10, 12, 14, 17, 21], [34, 36, 38, 41, 45, 50], [64, 66, 68, 70, 72, 74, 77, 80, 84, 88, 92]] },
    { name: 'atas', src: 'cd2eeb96', calm: [20, 46], hits: [[6, 8, 10, 12, 15, 19], [26, 28, 30, 33, 37, 42], [50, 52, 54, 56, 58, 60, 63, 66, 70, 74, 79]] }
  ];
  const FALL = [18, 22, 26, 29, 32, 34, 36, 38, 40, 43, 46, 49, 52, 55, 58, 61, 64, 66, 68, 71, 74, 78, 84];

  const all = (part) => {
    const raw = ff(['-i', find(part), '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']), size = VW * VH * 4;
    return (n) => { if ((n + 1) * size > raw.length) throw new Error('Gambar tidak ada: ' + n); return raw.subarray(n * size, (n + 1) * size); };
  };
  const diff = (a, b, o) => Math.abs(a[o] - b[o]) + Math.abs(a[o + 1] - b[o + 1]) + Math.abs(a[o + 2] - b[o + 2]);

  // Susun gambar menjadi lembar; ruang kosong yang sama di semua gambar dipangkas
  const sheet = (name, pics, fx, fy, scale) => {
    const { w, h } = pics[0];
    let l = w, r = 0, t = h, b = 0;
    for (const p of pics) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p.buf[(y * w + x) * 4 + 3] > 10) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); }
    const cw = r - l + 1, ch = b - t + 1, cols = Math.min(pics.length, Math.floor(4000 / cw)), W = cols * cw, H = Math.ceil(pics.length / cols) * ch, out = Buffer.alloc(W * H * 4);
    pics.forEach((p, f) => {
      for (let y = 0; y < ch; y++) p.buf.copy(out, ((Math.floor(f / cols) * ch + y) * W + (f % cols) * cw) * 4, ((t + y) * w + l) * 4, ((t + y) * w + l + cw) * 4);
    });
    encode(name, out, W, H, 80);
    // x, y = pojok kiri atas terhadap titik tengah alas, dalam piksel layar
    return { cols, w: cw, h: ch, x: +((fx + l / scale - CX) * SHOW).toFixed(1), y: +((fy + t / scale - BASE) * SHOW).toFixed(1), k: +(SHOW / scale).toFixed(4) };
  };

  const info = { rows: ROWS.map(([a, b]) => [+((a - BASE) * SHOW).toFixed(1), +((b - BASE) * SHOW).toFixed(1)]), edge: +((EDGE - CX) * SHOW).toFixed(1) };
  const fall = all('77213fba');
  let intact = null;
  const states = [clean(fall(0), VW, VH), null, Buffer.alloc(VW * VH * 4), Buffer.alloc(VW * VH * 4)]; // Rusak, utuh, retak 1, retak 2
  BLOCKS.forEach((bl, row) => {
    const frame = all(bl.src);
    if (!intact) { intact = clean(frame(0), VW, VH); states[1] = intact; }
    const [y0, y1] = ROWS[row], first = frame(0), calm = bl.calm.map(frame);
    calm.forEach((raw, i) => {
      for (let y = y0; y < y1; y++) for (let x = EDGE; x < VW; x++) {
        const o = (y * VW + x) * 4, a = intact[o + 3];
        if (!a) continue;
        const solid = raw[o + 1] - Math.max(raw[o], raw[o + 2]) < 30; // Serpihan lepas jangan melubangi blok
        for (let c = 0; c < 3; c++) states[2 + i][o + c] = solid && a > 250 ? raw[o + c] : intact[o + c];
        states[2 + i][o + 3] = a;
      }
    });
    const last = frame(95), pics = [];
    bl.hits.forEach((list, stage) => list.forEach((n, i) => {
      const raw = frame(n), px = clean(raw, VW, VH), before = stage ? calm[stage - 1] : first, after = stage < 2 ? calm[stage] : last;
      const tail = (list.length - i) / 3; // Tiga gambar terakhir memudar
      for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) {
        const o = (y * VW + x) * 4;
        if (!px[o + 3]) continue;
        let k = Math.min(1, tail, (VW - 1 - x) / 40, (y + 1) / 30);
        if (intact[o + 3] > 5) { // Di depan prasasti: hanya yang berubah, yaitu serpihan dan kilat
          const inside = x >= EDGE && y >= y0 - 6 && y < Math.min(y1, 612) + 6, flash = raw[o] + raw[o + 1] + raw[o + 2] > 690;
          if (!inside && !flash && !(stage === 2 && i > 1)) k = 0; // Getaran seluruh batu di video tidak ikut
          else if (!(inside && stage === 2 && i < 3)) k *= Math.max(0, Math.min(1, (Math.min(diff(raw, before, o), diff(raw, after, o), diff(raw, first, o)) - 70) / 60));
        }
        px[o + 3] = Math.round(px[o + 3] * k);
      }
      pics.push(shrink(px, VW, VH, 560, 0, VW - 560, VH, HALF));
    }));
    info[bl.name] = { ...sheet('s9_pras_' + bl.name, pics, 560, 0, HALF), n: bl.hits.map((l) => l.length) };
  });

  const still = states.map((s) => shrink(s, VW, VH, BOX.x, BOX.y, BOX.w, BOX.h, SHOW)), sw = still[0].w, sh = still[0].h, buf = Buffer.alloc(sw * 4 * sh * 4);
  still.forEach((p, i) => { for (let y = 0; y < sh; y++) p.buf.copy(buf, (y * sw * 4 + i * sw) * 4, y * sw * 4, (y + 1) * sw * 4); });
  encode('s9_pras_diam', buf, sw * 4, sh, 90);
  info.diam = { w: sw, h: sh, x: +((BOX.x - CX) * SHOW).toFixed(1), y: +((BOX.y - BASE) * SHOW).toFixed(1) };

  const pics = FALL.map((n) => {
    const px = clean(fall(n), VW, VH);
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) {
      const o = (y * VW + x) * 4;
      let k = Math.min(1, x / 110, (VW - 1 - x) / 110, (y + 1) / 60, (VH - y) / 12);
      if (n > 66 && (y < (n > 69 ? 396 : 352) || (y < 430 && Math.abs(x - CX) > 85 && px[o + 2] > px[o] + 8))) k = 0; // Sisa roh yang sudah kehijauan
      px[o + 3] = Math.round(px[o + 3] * k);
    }
    return shrink(px, VW, VH, 0, 0, VW, VH, HALF);
  });
  info.runtuh = { ...sheet('s9_pras_runtuh', pics, 0, 0, HALF), n: FALL.length, boom: FALL.indexOf(36) };

  const game = path.join(ROOT, 'index.html'), html = fs.readFileSync(game, 'utf8'), mark = /\/\*PRASASTI\*\/.*?\/\*END_PRASASTI\*\//s;
  if (mark.test(html)) fs.writeFileSync(game, html.replace(mark, () => '/*PRASASTI*/' + JSON.stringify(info) + '/*END_PRASASTI*/'));
  else console.log('Penanda PRASASTI belum ada di index.html');
  console.log(JSON.stringify(info));
}
