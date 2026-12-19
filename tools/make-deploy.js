// Menyiapkan folder "siap_unggah" berisi file yang dipakai game saja.
// Jalankan lagi setiap kali game berubah:  node tools/make-deploy.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'siap_unggah');

fs.mkdirSync(path.join(OUT, 'assets', 'game'), { recursive: true });
for (const f of ['index.html', 'tonton.html', 'online-config.js']) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));

let bytes = ['index.html', 'tonton.html', 'online-config.js'].reduce((n, f) => n + fs.statSync(path.join(ROOT, f)).size, 0);
const files = fs.readdirSync(path.join(ROOT, 'assets', 'game')).filter((f) => f.endsWith('.webp'));
for (const f of fs.readdirSync(path.join(OUT, 'assets', 'game'))) { // Buang gambar lama yang sudah tidak dipakai
  if (f.endsWith('.webp') && !files.includes(f)) fs.unlinkSync(path.join(OUT, 'assets', 'game', f));
}
for (const f of files) {
  const from = path.join(ROOT, 'assets', 'game', f);
  fs.copyFileSync(from, path.join(OUT, 'assets', 'game', f));
  bytes += fs.statSync(from).size;
}
console.log(`${files.length + 3} file, ${(bytes / 1e6).toFixed(1)} MB -> ${OUT}`);
