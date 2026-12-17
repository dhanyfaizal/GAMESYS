# Daftar aset Stage 2: Lembah Bara

Semua gambar di bawah sudah ada versi sementaranya di `assets/game/`, jadi Stage 2 sudah bisa dimainkan. Ganti satu per satu, urutannya bebas.

## Cara mengganti

1. Buat gambarnya, lalu simpan di folder `assets/` dengan nama dari tabel, misalnya `assets/s2_enemy_small.png`. Boleh `.png`, `.jpg`, atau `.jpeg`.
2. Olah gambarnya (latar dihapus dan ukuran disamakan otomatis):

   ```powershell
   node tools/build-assets.js s2_enemy_small
   ```

3. Buka `index.html?stage=2`, lalu tekan **LANJUT STAGE 2** untuk melihat hasilnya.
4. Setelah puas, perbarui folder `siap_unggah`:

   ```powershell
   node tools/make-deploy.js
   ```

Jangan menaruh gambar mentah langsung di `assets/game/`. Folder itu khusus hasil olahan.

## Aturan semua gambar karakter

- Persegi 2048x2048, 3x3 sel sama besar, dipisah garis putih tipis.
- Latar hijau polos `#14F00E`, tanpa bayangan. Jangan ada warna hijau di karakternya.
- Menghadap **kanan**, ukuran sama di semua sel, kaki di garis yang sama.
- Tanpa tulisan.

Urutan sel dibaca dari kiri ke kanan, lalu ke bawah.

## Musuh

Kerjakan sepasang: lembar utama dan lembar jalan, supaya karakternya sama.

| Nama file | Peran | Sel 1-9 |
|---|---|---|
| `s2_enemy_small` | Musuh kecil | diam, lari, lompat, **cakar**, merangkak, **terluka**, **kalah**, mengaum, jongkok |
| `s2_enemy_medium` | Musuh sedang | diam, lari, angkat senjata, **ayun**, pukul tanah, jaga, **terluka**, **kalah**, mengaum |
| `s2_enemy_large` | Musuh besar, juga Panglima Bara (diperbesar) | diam, lari, angkat senjata, ayun, **pukul tanah**, jaga, **terluka**, **kalah**, mengaum |
| `s2_enemy_flying` | Musuh terbang | melayang, terbang, menukik, kepak, cakar, sembur api, **terluka**, **kalah**, mengaum |
| `s2_enemy_small_walk` | Jalan | 1-6 jalan berulang, 7-8 diam bernapas, 9 ancang-ancang |
| `s2_enemy_medium_walk` | Jalan | sama seperti di atas |
| `s2_enemy_large_walk` | Jalan | sama seperti di atas |
| `s2_enemy_flying_fly` | Terbang | 1-6 kepak sayap berulang, 7 menarik napas, 8 mulut terbuka tanpa api, 9 menukik |

Sel bercetak tebal adalah yang paling sering terlihat di game dari lembar utama.

## Boss: Raja Bara

| Nama file | Wujud | Sel 1-9 |
|---|---|---|
| `s2_boss_form1` | Raja Bara | diam, jalan, siap, **tebas**, **hantam**, bertahan, terluka, **kalah**, **berubah wujud** |
| `s2_boss_form2` | Golem Bara | diam, jalan, **angkat senjata**, **tebas**, **hantam**, tinju, terluka, **kalah**, **berubah wujud** |
| `s2_boss_form3` | Titan Bara | diam, jalan, **angkat tangan**, **tebas**, **hantam**, sinar, terluka, **kalah**, **berubah wujud** |
| `s2_boss_form1_walk`, `s2_boss_form2_walk` | Jalan | 1-6 jalan berulang, 7 diam, 8 bersiap (juga saat memanggil api), 9 ancang-ancang tebas |
| `s2_boss_form3_walk` | Jalan | 1-6 jalan berulang, 7 diam, 8 mengumpulkan tenaga, 9 mulut terbuka tanpa sinar |
| `s2_fx_beam` | Sinar Titan | sama seperti nomor 10 di `PROMPT_GAMBAR_TAHAP3.md`, dengan warna api |

## Latar

Ukuran 16:9, minimal 1920x1080. Kalau bagian atasnya perlu tembus pandang, isi dengan **magenta polos** `#FF00FF`, atau simpan sebagai PNG transparan.

| Nama file | Isi | Catatan |
|---|---|---|
| `s2_sky` | Langit | Memenuhi seluruh gambar |
| `s2_mid_a` | Gerbang Belakang | Latar area pertama |
| `s2_mid_b` | Padang bara | Dipakai 3 kali berturut-turut, jadi tepi kiri dan kanannya harus menyambung |
| `s2_mid_c` | Takhta Bara | Arena boss. Tepi kirinya memudar otomatis |
| `s2_ground` | Tanah | Hanya bagian y 760 sampai 1080 yang dipakai. Permukaan jalan di tinggi yang sama dengan `Layer3_ground.png`, tepi kiri dan kanan menyambung |
| `s2_fg_top` | Dahan atau rantai di atas | Hanya 360 piksel teratas, bagian tengah gambar magenta |
| `s2_fg_bottom` | Semak atau batu di depan | Hanya 420 piksel terbawah, bagian tengah gambar magenta |
| `s2_tree_divider` | Pohon atau pilar besar penutup sambungan | Satu objek, latar magenta, tepi atas penuh |

## Benda

Persegi 2048x2048, 3x3 sel.

| Nama file | Latar | Sel 1-9 |
|---|---|---|
| `s2_platforms` | magenta | batu melayang kecil, sedang, lebar; jembatan utuh, retak, putus; balok batu, pilar, tangga |
| `s2_decor_campus` | magenta | bendera 3 gerakan; bangku, lampu, papan arah; sepeda, pot, panji |
| `s2_props` | hijau | tong utuh, retak, hancur; peti utuh, retak, hancur; guci utuh, retak, hancur |

Untuk `s2_platforms`, letak dan ukuran tiap benda harus mengikuti `Jumping_platforms_sprite_sheet_68e11c45.jpg`, karena tinggi pijakan hero diukur dari gambar itu.

Retakan menyala di batu rapuh, semburan api, dan tanda api jatuh digambar langsung oleh game, jadi tidak perlu dibuat.
