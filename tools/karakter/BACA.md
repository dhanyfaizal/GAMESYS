# Alat pembuat gerakan karakter
Butuh node, ffmpeg, dan server studio Vivix (`tools/vivix`) yang menyala. Tiap karakter punya satu folder kerja berhuruf (k, i, l).

1. `iris.js`, `pasang.js` : potong lembar 4 arah, pasang senjata, jadikan gambar awal
2. `putar.sh`, `serong.js`, `cermin.js` : 4 arah serong dari video putar badan
3. `jalan.sh`, `aksi.sh`, `gen.mjs` : video jalan, diam, dan aksi (memakai kredit)
4. `resep.js` : frame mana yang dipakai untuk tiap gerakan
5. `potong.js` : hapus latar, samakan ukuran dan pijakan, susun lembar
6. `rakit.js` : PNG kotak-kotak, `data.json`, dan `coba_gerakan.html`

7. `pasang-game.js` : mengecilkan lembar ke ukuran game (`assets/game`) dan mencetak angka untuk tabel `N_MOVES`, `B_MOVES`, `S2_MOVES` di `index.html`

Isi `data.json`: `n` jumlah langkah, `w`/`h` ukuran sel, `ax`/`ay` titik pijak, `fps`, `ulang`, `kolom` sel per baris, `gambar` urutan sel (kalau ada).
