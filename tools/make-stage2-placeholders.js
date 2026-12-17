// Membuat gambar sementara Stage 2 (assets/game/s2_*.webp) dengan mewarnai ulang gambar Stage 1.
// File yang sudah ada TIDAK ditimpa, jadi gambar pengganti Anda aman.
// Paksa buat ulang satu file:  node tools/make-stage2-placeholders.js --force sky
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'assets', 'game');
const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter((a) => a !== '--force');

// Matriks 3x3 untuk colorchannelmixer: hasil merah, hijau, biru dari warna asal
const mix = (r, g, b) => 'format=rgba,colorchannelmixer=' +
  `rr=${r[0]}:rg=${r[1]}:rb=${r[2]}:gr=${g[0]}:gg=${g[1]}:gb=${g[2]}:br=${b[0]}:bg=${b[1]}:bb=${b[2]}`;

// Putaran rona yang menjaga terang-gelap
function hue(deg, gain = 1) {
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
  const m = [
    [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928],
    [0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.140, 0.072 - c * 0.072 - s * 0.283],
    [0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072]
  ].map((row) => row.map((v) => Math.max(-2, Math.min(2, v * gain)).toFixed(4)));
  return mix(...m);
}

const EMBER = mix([0.62, 0.6, 0.12], [0.2, 0.42, 0.1], [0.14, 0.2, 0.5]); // Hijau menjadi merah kecokelatan
const DUSK = mix([0.55, 0.35, 0.3], [0.1, 0.4, 0.12], [0.1, 0.12, 0.5]);  // Langit biru menjadi ungu kemerahan

const JOBS = {
  sky: ['sky', DUSK],
  mid_a: ['mid_forest', EMBER], mid_b: ['mid_forest', EMBER], mid_c: ['mid_temple', EMBER],
  ground: ['ground', EMBER], fg_top: ['fg_top', EMBER], fg_bottom: ['fg_bottom', EMBER],
  tree_divider: ['tree_divider', EMBER], platforms: ['platforms', EMBER], decor_campus: ['decor_campus', EMBER],
  props: ['props', mix([0.8, 0.1, 0.1], [0.1, 0.65, 0.1], [0.1, 0.1, 0.8])],
  fx_beam: ['fx_beam', hue(195, 1.1)],
  enemy_small: ['enemy_small', hue(265)], enemy_medium: ['enemy_medium', mix([1.1, 0.1, 0], [0.1, 0.72, 0.1], [0, 0.1, 0.62])],
  enemy_large: ['enemy_large', hue(235, 1.1)], enemy_flying: ['enemy_flying', hue(85, 1.15)],
  boss_form1: ['boss_form1', hue(180)], boss_form2: ['boss_form2', hue(180)], boss_form3: ['boss_form3', hue(180)]
};
// Lembar jalan memakai warna yang sama dengan lembar utamanya
for (const key of ['enemy_small', 'enemy_medium', 'enemy_large', 'boss_form1', 'boss_form2', 'boss_form3']) JOBS[key + '_walk'] = [key + '_walk', JOBS[key][1]];
JOBS.enemy_flying_fly = ['enemy_flying_fly', JOBS.enemy_flying[1]];

for (const [name, [from, filter]] of Object.entries(JOBS)) {
  if (only.length && !only.includes(name)) continue;
  const out = path.join(DIR, `s2_${name}.webp`);
  if (fs.existsSync(out) && !force) {
    console.log(`s2_${name}`.padEnd(24), 'sudah ada, dilewati');
    continue;
  }
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(DIR, from + '.webp'), '-vf', filter, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', out]);
  if (r.status !== 0) throw new Error(name + ': ' + r.stderr);
  console.log(`s2_${name}`.padEnd(24), Math.round(fs.statSync(out).size / 1024) + ' KB');
}
