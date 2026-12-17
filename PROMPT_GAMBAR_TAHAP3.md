# Prompt gambar tahap 3: Chronicles of STIKOM

Ada 14 gambar. Semuanya tidak harus dibuat sekaligus. Mulai dari Prioritas 1, karena itu yang paling terlihat saat bermain.

## Cara memakai

1. Buka generator gambar yang bisa menerima gambar referensi, misalnya Gemini.
2. **Lampirkan gambar referensi** yang tertulis di tiap bagian (ada di folder `assets/`). Ini yang menjaga karakter dan gayanya tetap sama.
3. Salin seluruh isi kotak prompt. Prompt ditulis dalam bahasa Inggris karena umumnya lebih dipatuhi generator.
4. Simpan hasilnya di folder `assets/` dengan nama file yang tertulis. Boleh `.png` atau `.jpeg`.

## Periksa sebelum disimpan

- Ada tepat 9 sel yang sama besar, dan tidak ada gambar yang terpotong atau menyentuh garis (kecuali `fx_beam` dan `tree_divider`).
- Latarnya satu warna rata, tanpa bayangan atau gradasi.
- Karakter menghadap **kanan** di semua sel, dengan ukuran dan senjata yang sama.
- Kaki kiri dan kanan benar-benar bergantian di sel 1 sampai 6.
- Tidak ada tulisan.

## Kalau hasilnya belum pas

Lanjutkan di percakapan yang sama, jangan mulai dari awal. Kalimat yang bisa dipakai:

- Kaki tidak bergantian: `Cell 4 must mirror the legs of cell 1: the LEFT leg is in front now. Keep everything else the same.`
- Ukuran berubah-ubah: `Make the character exactly the same size in all 9 cells, feet on the same line.`
- Latar tidak rata: `Replace the background with one flat solid color, no shadow and no gradient.`
- Gambar keluar sel: `Scale the drawings down to 85% so nothing touches the cell borders.`

---

# Prioritas 1: paling terlihat saat bermain

## 1. Ikon item: ramuan, bintang, koin

- **Simpan sebagai:** `assets/items.png`
- **Lampirkan:** `assets/props.jpeg`
- **Catatan:** Menggantikan lingkaran bersimbol yang sekarang.

```text
A sprite sheet of 3 collectible game items, 3 animation frames each.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Every item is the same size and floats in the center of its cell.
Row 1, healing potion: a round glass bottle with a cork and bright red liquid. Cell 1: liquid level. Cell 2: liquid tilted left with bubbles. Cell 3: liquid tilted right with a small white sparkle.
Row 2, power star: a chunky golden five-pointed star with a carved rune. Cell 4: front view. Cell 5: rotated slightly to the side. Cell 6: front view with small white sparkles.
Row 3, ancient coin: a thick gold coin with an embossed open book. Cell 7: front view. Cell 8: three-quarter view, half as wide. Cell 9: edge view, very thin.
Solid shapes with crisp edges, no soft glow or aura around the items.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 2. Animasi jalan imp kecil

- **Simpan sebagai:** `assets/enemy_small_walk.png`
- **Lampirkan:** `assets/enemy_small.jpeg`
- **Catatan:** Sekarang hanya punya 2 pose jalan.

```text
A walk cycle sprite sheet of the small horned imp from the reference image: reddish-brown skin, purple fur, yellow eyes, ragged loincloth, thin tail.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Consistency: the same character in all 9 cells, with identical proportions, costume, colors and size. Camera is a flat side view, character facing RIGHT in every cell. In every ground pose the feet rest on the same horizontal line at 92% of the cell height.

Frames, read left to right, top to bottom. Cells 1 to 6 are one smooth looping walk cycle, and the legs must clearly alternate:
1. Contact: RIGHT leg forward, heel touching the ground, left leg back.
2. Down: weight sinks onto the right leg, body at its lowest.
3. Passing: left leg swings past the right leg, knee bent.
4. Contact: LEFT leg forward, heel touching the ground, right leg back.
5. Down: weight sinks onto the left leg, body at its lowest.
6. Passing: right leg swings past the left leg, knee bent.
Cell 7: standing idle, relaxed. Cell 8: standing idle, chest raised as it breathes in. Cell 9: sneaky crouch, ready to pounce.
Quick, mischievous, bouncy walk with the tail swinging.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 3. Animasi jalan monster gada

- **Simpan sebagai:** `assets/enemy_medium_walk.png`
- **Lampirkan:** `assets/enemy_medium.jpeg`
- **Catatan:** Cukup satu gada, karena di gambar lama jumlahnya berubah-ubah.

```text
A walk cycle sprite sheet of the horned beast warrior from the reference image: gray-brown fur, skull shoulder pad, leather straps. It carries exactly ONE spiked wooden club, always in the same hand.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Consistency: the same character in all 9 cells, with identical proportions, costume, colors and size. Camera is a flat side view, character facing RIGHT in every cell. In every ground pose the feet rest on the same horizontal line at 92% of the cell height.

Frames, read left to right, top to bottom. Cells 1 to 6 are one smooth looping walk cycle, and the legs must clearly alternate:
1. Contact: RIGHT leg forward, heel touching the ground, left leg back.
2. Down: weight sinks onto the right leg, body at its lowest.
3. Passing: left leg swings past the right leg, knee bent.
4. Contact: LEFT leg forward, heel touching the ground, right leg back.
5. Down: weight sinks onto the left leg, body at its lowest.
6. Passing: right leg swings past the left leg, knee bent.
Cell 7: standing idle, club resting on the shoulder. Cell 8: the same idle pose, chest raised as it breathes in. Cell 9: club pulled back, about to swing.
Heavy, aggressive stomp. No dust clouds.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 4. Animasi jalan monster palu

- **Simpan sebagai:** `assets/enemy_large_walk.png`
- **Lampirkan:** `assets/enemy_large.jpeg`
- **Catatan:** Palunya harus ada di semua frame.

```text
A walk cycle sprite sheet of the huge horned brute from the reference image: dark brown fur, shoulder armor with a glowing orange rune, chains, tooth belt. It carries exactly ONE giant stone hammer in every cell, always in the same hands.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Consistency: the same character in all 9 cells, with identical proportions, costume, colors and size. Camera is a flat side view, character facing RIGHT in every cell. In every ground pose the feet rest on the same horizontal line at 92% of the cell height.

Frames, read left to right, top to bottom. Cells 1 to 6 are one smooth looping walk cycle, and the legs must clearly alternate:
1. Contact: RIGHT leg forward, heel touching the ground, left leg back.
2. Down: weight sinks onto the right leg, body at its lowest.
3. Passing: left leg swings past the right leg, knee bent.
4. Contact: LEFT leg forward, heel touching the ground, right leg back.
5. Down: weight sinks onto the left leg, body at its lowest.
6. Passing: right leg swings past the left leg, knee bent.
Cell 7: standing idle, hammer resting on the shoulder. Cell 8: the same idle pose, chest raised as it breathes in. Cell 9: hammer raised high overhead, about to smash.
Very heavy, slow stomp with the body leaning forward. No dust clouds.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 5. Animasi terbang

- **Simpan sebagai:** `assets/enemy_flying_fly.png`
- **Lampirkan:** `assets/enemy_flying.jpeg`
- **Catatan:** Kepakan sayap yang utuh.

```text
A flying animation sprite sheet of the small winged bat-imp from the reference image: dark purple fur, red-brown wing membranes, yellow eyes, small horns, thin tail.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Camera is a flat side view, facing RIGHT in every cell. Same character, proportions and size in all cells, with the head and body at the same position in cells 1 to 6. Only the wings, legs and tail move.
Cells 1 to 6 are one smooth looping wing flap:
1. Wings fully raised. 2. Wings halfway down. 3. Wings level, spread wide. 4. Wings fully down. 5. Wings folding in, starting to rise. 6. Wings halfway up.
Cell 7: inhaling, cheeks puffed, before breathing fire. Cell 8: mouth wide open, but with NO fire drawn. Cell 9: diving with claws forward and wings swept back.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

---

# Prioritas 2: boss dan efek

## 6. Jalan boss form 1

- **Simpan sebagai:** `assets/boss_form1_walk.png`
- **Lampirkan:** `assets/boss_form1.jpeg`

```text
A walk cycle sprite sheet of the armored temple guardian from the reference image: horned full helmet, stone and bronze armor, glowing blue runes, red cloth, ONE huge rune sword in every cell. No shield.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Consistency: the same character in all 9 cells, with identical proportions, costume, colors and size. Camera is a flat side view, character facing RIGHT in every cell. In every ground pose the feet rest on the same horizontal line at 92% of the cell height.

Frames, read left to right, top to bottom. Cells 1 to 6 are one smooth looping walk cycle, and the legs must clearly alternate:
1. Contact: RIGHT leg forward, heel touching the ground, left leg back.
2. Down: weight sinks onto the right leg, body at its lowest.
3. Passing: left leg swings past the right leg, knee bent.
4. Contact: LEFT leg forward, heel touching the ground, right leg back.
5. Down: weight sinks onto the left leg, body at its lowest.
6. Passing: right leg swings past the left leg, knee bent.
Cell 7: standing idle, sword lowered. Cell 8: the same idle pose, chest raised, runes brighter. Cell 9: sword pulled far back, about to slash.
Slow, heavy, menacing march.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 7. Jalan boss form 2

- **Simpan sebagai:** `assets/boss_form2_walk.png`
- **Lampirkan:** `assets/boss_form2.jpeg`

```text
A walk cycle sprite sheet of the awakened stone golem from the reference image: no helmet, roaring horned stone face, cracked chest with a glowing blue core, armor on one shoulder only, ONE huge rune sword in every cell.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Consistency: the same character in all 9 cells, with identical proportions, costume, colors and size. Camera is a flat side view, character facing RIGHT in every cell. In every ground pose the feet rest on the same horizontal line at 92% of the cell height.

Frames, read left to right, top to bottom. Cells 1 to 6 are one smooth looping walk cycle, and the legs must clearly alternate:
1. Contact: RIGHT leg forward, heel touching the ground, left leg back.
2. Down: weight sinks onto the right leg, body at its lowest.
3. Passing: left leg swings past the right leg, knee bent.
4. Contact: LEFT leg forward, heel touching the ground, right leg back.
5. Down: weight sinks onto the left leg, body at its lowest.
6. Passing: right leg swings past the left leg, knee bent.
Cell 7: standing idle, sword lowered. Cell 8: the same idle pose, chest raised, core brighter. Cell 9: sword pulled far back, about to slash.
Fast, furious, heavy steps.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 8. Jalan boss form 3

- **Simpan sebagai:** `assets/boss_form3_walk.png`
- **Lampirkan:** `assets/boss_form3.jpeg`
- **Catatan:** Paling penting di kelompok ini: form 3 sekarang hanya punya satu pose jalan.

```text
A walk cycle sprite sheet of the colossal crystal titan from the reference image: giant gray stone body, blue crystal spikes on the shoulders and forearms, glowing blue chest core, horns, torn red cloth. NO sword, empty hands in every cell.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Consistency: the same character in all 9 cells, with identical proportions, costume, colors and size. Camera is a flat side view, character facing RIGHT in every cell. In every ground pose the feet rest on the same horizontal line at 92% of the cell height.

Frames, read left to right, top to bottom. Cells 1 to 6 are one smooth looping walk cycle, and the legs must clearly alternate:
1. Contact: RIGHT leg forward, heel touching the ground, left leg back.
2. Down: weight sinks onto the right leg, body at its lowest.
3. Passing: left leg swings past the right leg, knee bent.
4. Contact: LEFT leg forward, heel touching the ground, right leg back.
5. Down: weight sinks onto the left leg, body at its lowest.
6. Passing: right leg swings past the left leg, knee bent.
Cell 7: standing idle, arms hanging. Cell 8: bracing with feet wide and arms pulled back, mouth closed, chest core very bright. Cell 9: leaning forward with feet wide, mouth wide open facing RIGHT, as if firing a horizontal beam, but with NO beam drawn.
Enormous, earth-shaking, hunched walk. No cracks or rocks on the ground.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 9. Bola api dan ledakan

- **Simpan sebagai:** `assets/fx_fire.png`
- **Lampirkan:** `assets/enemy_flying.jpeg`

```text
A visual effects sprite sheet of cartoon fire for a 2D game.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Cells 1 to 3: a looping fireball flying to the RIGHT, round bright yellow core, orange body, short red flame tail trailing to the left, the flame shape slightly different in each cell.
Cells 4 to 9: one explosion sequence, centered: 4. small white-yellow flash. 5. star-shaped burst. 6. large orange fireball. 7. fireball breaking apart with dark smoke. 8. thin smoke puffs and a few sparks. 9. last small gray smoke wisps.
Solid cel-shaded shapes with crisp edges, no soft glow or transparent haze.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 10. Laser mendatar boss

- **Simpan sebagai:** `assets/fx_beam.png`
- **Lampirkan:** `assets/boss_form3.jpeg`
- **Catatan:** Bagian tengahnya akan diulang agar laser bisa sepanjang apa pun. Jadi khusus gambar ini, laser memang menyentuh tepi sel.

```text
A visual effects sprite sheet of a thick horizontal energy beam for a 2D game: white-hot core, bright cyan body, small electric arcs.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines.

All 9 beams are perfectly horizontal, at the exact vertical center of the cell, with the same thickness of 30% of the cell height. The 3 rows are 3 animation frames of the same beam, only the electric arcs change.
Column 1, beam start: a bright round energy burst at the left, the beam leaving it and running all the way to the RIGHT edge of the cell.
Column 2, beam middle: the beam runs straight from the LEFT edge to the RIGHT edge of the cell, seamless so that copies can be joined side by side.
Column 3, beam end: the beam enters from the LEFT edge and ends in a splash of energy before the right margin.
Solid cel-shaded shapes with crisp edges, no soft haze.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

---

# Prioritas 3: dunia dan identitas kampus

## 11. Benda kampus yang bisa dihancurkan

- **Simpan sebagai:** `assets/props_campus.png`
- **Lampirkan:** `assets/props.jpeg`
- **Catatan:** Susunannya sama dengan `props.jpeg`: utuh, retak, hancur.

```text
A sprite sheet of 3 breakable campus objects, each shown in 3 damage states, in a fantasy ruins setting.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Column 1 is intact, column 2 is cracked and damaged, column 3 is completely smashed into a low pile of debris. Every object stands on the same horizontal line at 88% of the cell height.
Row 1: a wooden campus notice board on two legs with blank paper sheets pinned to it.
Row 2: a tall stack of thick old books in red, blue and brown covers, tied with rope.
Row 3: an old beige desktop computer with a bulky CRT monitor, on top of its case.
The papers, book covers and screen are blank.

Background: one perfectly flat, solid chroma green color (#14F00E) in every cell. No gradient, no texture, no cast shadow on the background. Do not use green anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 12. Dekorasi kampus

- **Simpan sebagai:** `assets/decor_campus.png`
- **Lampirkan:** `assets/layer2_midground.png`
- **Catatan:** Memakai latar **magenta** karena ada tanaman hijau.

```text
A sprite sheet of campus decorations for a 2D side-scrolling game, with slight moss and vines like an overgrown ruin.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Flat side view. Every object stands on the same horizontal line at 92% of the cell height.
Row 1: the same tall flagpole with an Indonesian flag, two equal horizontal bands, RED on top and WHITE below, waving to the right. Cells 1, 2 and 3 are 3 frames of the cloth waving.
Row 2: cell 4, a stone and wood garden bench. Cell 5, an old iron garden lamp post. Cell 6, a wooden signpost with two blank arrow boards.
Row 3: cell 7, a parked old bicycle. Cell 8, a large stone planter with leafy plants. Cell 9, a blank vertical cloth banner on a pole.

Background: one perfectly flat, solid magenta color (#FF00FF) in every cell. No gradient, no texture, no cast shadow on the background. Do not use magenta or pink anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 13. Platform untuk melompat

- **Simpan sebagai:** `assets/platforms.png`
- **Lampirkan:** `assets/Layer3_ground.png`
- **Catatan:** Memakai latar **magenta** karena ada rumput. Pemasangannya juga butuh aturan gerak baru di game.

```text
A sprite sheet of jumping platforms for a 2D side-scrolling platformer, matching the grassy rock ground in the reference image.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one square image, 1:1, 2048x2048, divided into a strict 3x3 grid of 9 equal square cells separated by thin straight white lines. Exactly one drawing per cell, centered. Nothing may touch or cross the cell borders; leave about 8% empty margin on every side.

Strict flat side view with no visible perspective. The top surface of every platform is straight, horizontal and easy to stand on.
Row 1, floating rock platforms with grass on top and hanging roots below: cell 1 narrow, cell 2 medium, cell 3 as wide as the margins allow.
Row 2, the same short wooden rope bridge, as wide as the margins allow: cell 4 intact, cell 5 cracked and sagging, cell 6 broken with falling planks.
Row 3, ancient stone: cell 7 a square carved block with moss, cell 8 a tall pillar with a flat top, cell 9 a staircase with 4 steps rising to the right.

Background: one perfectly flat, solid magenta color (#FF00FF) in every cell. No gradient, no texture, no cast shadow on the background. Do not use magenta or pink anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```

## 14. Pohon besar penutup sambungan

- **Simpan sebagai:** `assets/tree_divider.png`
- **Lampirkan:** `assets/bg3.jpeg`
- **Catatan:** Menutup titik berkabut antara hutan dan kuil. Gambar ini **bukan grid**.

```text
One single giant ancient tree for a 2D side-scrolling game background, with a very thick twisted trunk, hanging vines, moss and carved stone ruins wrapped in its roots.

Art style: 2D side-scrolling fantasy game sprite, hand-drawn cartoon, clean bold dark outlines, cel shading with soft painted highlights, warm adventurous mood. Match the attached reference image exactly in line weight, colors and shading.

Layout: one portrait image, 3:4, only one tree, no grid and no border lines. The trunk is in the center and at least one third of the image width. The leafy crown runs off the top edge and fills the full width of the upper third. The roots spread out on a flat horizontal line at 92% of the image height, with nothing below them.

Background: one perfectly flat, solid magenta color (#FF00FF) in every cell. No gradient, no texture, no cast shadow on the background. Do not use magenta or pink anywhere in the artwork.

No text, no letters, no numbers, no labels, no watermark, no logo.
```
