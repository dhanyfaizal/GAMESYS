// Menyiapkan folder "siap_unggah" berisi file yang dipakai game saja.
// Jalankan lagi setiap kali game berubah:  node tools/make-deploy.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'siap_unggah');

fs.mkdirSync(path.join(OUT, 'assets', 'game'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'index.html'), path.join(OUT, 'index.html'));

let bytes = fs.statSync(path.join(ROOT, 'index.html')).size;
const files = fs.readdirSync(path.join(ROOT, 'assets', 'game')).filter((f) => f.endsWith('.webp'));
for (const f of files) {
  const from = path.join(ROOT, 'assets', 'game', f);
  fs.copyFileSync(from, path.join(OUT, 'assets', 'game', f));
  bytes += fs.statSync(from).size;
}
console.log(`${files.length + 1} file, ${(bytes / 1e6).toFixed(1)} MB -> ${OUT}`);
