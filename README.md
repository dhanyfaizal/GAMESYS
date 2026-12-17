# Chronicles of STIKOM

Game petualangan side-scroller di browser, dengan dua stage dan dua karakter. Bisa dimainkan dengan keyboard atau layar sentuh.

## Menjalankan

Buka `index.html` di browser. Tidak perlu memasang apa pun.

## Susunan

- `index.html`: seluruh kode game
- `assets/game/`: gambar siap pakai
- `tools/`: pengolah gambar (butuh Node.js dan ffmpeg)
- `ASET_STAGE2.md`: daftar gambar Stage 2 yang bisa diganti

## Deploy

Vercel menjalankan `node tools/make-deploy.js` lalu menyajikan folder `siap_unggah/`.
