# Prompt animasi lari hero, satu prompt per adegan

## Kenapa hasil sebelumnya belum sesuai

- **Generator kesulitan membuat banyak pose sekaligus.** Dalam satu gambar berisi 11 pose, kakinya sering tertukar atau posenya berulang.
- **Lembar referensinya sendiri kurang tepat.** Pose 06, 07, 08, dan 09 hampir sama, jadi kalau ditiru persis larinya tetap patah-patah.
- **Kata "kaki kiri" dan "kaki kanan" sering salah dipahami.** Di sini dipakai "NEAR" (dekat kamera) dan "FAR" (jauh dari kamera).

Siklusnya saya jadikan **8 adegan**: 4 pose untuk satu kaki, lalu 4 pose yang sama dengan kaki bertukar. Jumlah genap membuat langkah kiri dan kanan seimbang. Gerakannya bisa dilihat di `referensi_lari/contoh_gerakan.gif`.

![Contoh gerakan](referensi_lari/contoh_gerakan.gif)

## Cara memakai

Ada dua cara. **Cara A** lebih lama, tetapi hasilnya lebih bisa diandalkan. **Cara B** cukup satu gambar, cocok untuk percobaan pertama.

### Cara A: satu gambar per adegan

1. Untuk tiap adegan, lampirkan **dua gambar dengan urutan ini**: pertama `hero_samping.png`, kedua `pose_N.png`.
2. Salin prompt adegan itu. Buat **satu gambar per prompt**.
3. Buka percakapan baru untuk tiap adegan, supaya pose sebelumnya tidak ikut terbawa.
4. Simpan sebagai `assets/run_1.png` sampai `assets/run_8.png`.

### Cara B: semua adegan sekaligus

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_semua.png`
- **Simpan sebagai:** `assets/run_semua.png`

Kalau hanya satu atau dua pose yang salah, buat ulang pose itu saja dengan Cara A.

```text
Draw a run cycle sprite sheet with exactly 8 poses of the SAME character, all running to the RIGHT in strict side view.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE with 8 poses: copy the exact limb angles of every pose, in the same order and the same grid position. ORANGE limbs are NEAR the camera, BLUE limbs are FAR from the camera. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Layout: a strict grid of 4 columns and 2 rows, 8 equal square cells separated by thin straight white lines, image ratio 2:1. One pose per cell, nothing crosses the cell borders. The character has the same size in every cell and the lowest foot is at 92% of the cell height.

Top row, the NEAR leg does the work:
1. Contact: NEAR leg stretched forward, heel on the ground. FAR foot lifted behind.
2. Down: NEAR knee bent, foot flat under the body, body low. FAR foot lifted high behind.
3. Passing: NEAR leg straight under the body. FAR knee bent, swinging past it. Legs close together.
4. Push off: NEAR leg stretched back, only the toes on the ground. FAR knee raised high in front.
Bottom row, the same 4 poses with the legs SWAPPED, the FAR leg does the work:
5. Contact: FAR leg stretched forward, heel on the ground. NEAR foot lifted behind.
6. Down: FAR knee bent, foot flat under the body, body low. NEAR foot lifted high behind.
7. Passing: FAR leg straight under the body. NEAR knee bent, swinging past it. Legs close together.
8. Push off: FAR leg stretched back, only the toes on the ground. NEAR knee raised high in front.
In every pose the arms swing opposite to the legs.

Draw the FAR leg and FAR arm slightly darker than the near ones. The scarf tail and headband tails fly back to the LEFT.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

Di gambar panduan, **oranye = anggota badan yang dekat kamera**, **biru = yang jauh**.

---

## Gambar hero yang dipakai

`hero_samping.png` diambil dari tampak samping di gambar Anda. Jangan lampirkan gambar yang berisi empat sisi, karena generator bisa ikut menggambar empat karakter.

![Hero](referensi_lari/hero_samping.png)

---

## Adegan 1. Tumit kaki DEKAT mendarat di depan

![Pose 1](referensi_lari/pose_1.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_1.png`
- **Simpan sebagai:** `assets/run_1.png`
- **Setara dengan nomor di lembar Anda:** 01

```text
Draw ONE single full-body character in ONE pose. This is frame 1 of 8 of a run cycle: CONTACT, near leg in front.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- NEAR leg: stretched FORWARD to the right, knee almost straight, only the HEEL touches the ground, toes pointing up.
- FAR leg: thigh slightly behind the body, knee bent about 90 degrees, shin horizontal, foot up in the air BEHIND the body.
- FAR arm: swings FORWARD, elbow bent, fist at chest height in front.
- NEAR arm: swings BACK, elbow pointing behind the body, fist next to the hip.
- Torso leans forward about 15 degrees. Head level, eyes looking right.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 2. Badan turun, bertumpu di kaki DEKAT

![Pose 2](referensi_lari/pose_2.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_2.png`
- **Simpan sebagai:** `assets/run_2.png`
- **Setara dengan nomor di lembar Anda:** 02

```text
Draw ONE single full-body character in ONE pose. This is frame 2 of 8 of a run cycle: DOWN, weight on the near leg.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- NEAR leg: carries all the weight, knee clearly BENT and in front of the body, foot completely FLAT on the ground under the body.
- FAR leg: thigh pointing straight down, knee bent more than 90 degrees, foot lifted high BEHIND the body.
- FAR arm: a little in front of the body, elbow bent 90 degrees.
- NEAR arm: a little behind the body, elbow bent 90 degrees.
- This is the LOWEST point of the run: the body sinks down and leans forward about 17 degrees.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 3. Kaki JAUH melewati kaki tumpuan

![Pose 3](referensi_lari/pose_3.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_3.png`
- **Simpan sebagai:** `assets/run_3.png`
- **Setara dengan nomor di lembar Anda:** 03

```text
Draw ONE single full-body character in ONE pose. This is frame 3 of 8 of a run cycle: PASSING, far leg swings past the near leg.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- NEAR leg: standing leg, almost straight under the body, foot FLAT on the ground.
- FAR leg: swinging forward PAST the standing leg, knee bent sharply and pointing right, heel close to the buttocks, foot off the ground.
- Both arms: close to the body, elbows bent 90 degrees, forearms pointing forward, almost overlapping.
- The legs are close together in this frame, NOT spread apart.
- The body is tall and upright, leaning forward only about 13 degrees.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 4. Kaki DEKAT menolak, lutut JAUH naik

![Pose 4](referensi_lari/pose_4.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_4.png`
- **Simpan sebagai:** `assets/run_4.png`
- **Setara dengan nomor di lembar Anda:** 04 dan 05

```text
Draw ONE single full-body character in ONE pose. This is frame 4 of 8 of a run cycle: PUSH OFF from the near leg.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- NEAR leg: pushes off BEHIND the body, stretched back to the left, heel lifted, only the TOES touch the ground.
- FAR leg: knee driven HIGH in front, thigh almost horizontal, shin hanging straight down, foot off the ground.
- NEAR arm: swings FORWARD, elbow bent, fist at chin height in front.
- FAR arm: swings BACK, elbow pointing behind the body.
- This is the highest and most powerful pose: the body is stretched and leans forward about 13 degrees.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 5. Tumit kaki JAUH mendarat di depan

![Pose 5](referensi_lari/pose_5.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_5.png`
- **Simpan sebagai:** `assets/run_5.png`
- **Setara dengan nomor di lembar Anda:** 06

```text
Draw ONE single full-body character in ONE pose. This is frame 5 of 8 of a run cycle: CONTACT, far leg in front.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- FAR leg: stretched FORWARD to the right, knee almost straight, only the HEEL touches the ground, toes pointing up.
- NEAR leg: thigh slightly behind the body, knee bent about 90 degrees, shin horizontal, foot up in the air BEHIND the body.
- NEAR arm: swings FORWARD, elbow bent, fist at chest height in front.
- FAR arm: swings BACK, elbow pointing behind the body, fist next to the hip.
- Torso leans forward about 15 degrees. Head level, eyes looking right.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 6. Badan turun, bertumpu di kaki JAUH

![Pose 6](referensi_lari/pose_6.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_6.png`
- **Simpan sebagai:** `assets/run_6.png`
- **Setara dengan nomor di lembar Anda:** 07 dan 10

```text
Draw ONE single full-body character in ONE pose. This is frame 6 of 8 of a run cycle: DOWN, weight on the far leg.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- FAR leg: carries all the weight, knee clearly BENT and in front of the body, foot completely FLAT on the ground under the body.
- NEAR leg: thigh pointing straight down, knee bent more than 90 degrees, foot lifted high BEHIND the body.
- NEAR arm: a little in front of the body, elbow bent 90 degrees.
- FAR arm: a little behind the body, elbow bent 90 degrees.
- This is the LOWEST point of the run: the body sinks down and leans forward about 17 degrees.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 7. Kaki DEKAT melewati kaki tumpuan

![Pose 7](referensi_lari/pose_7.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_7.png`
- **Simpan sebagai:** `assets/run_7.png`
- **Setara dengan nomor di lembar Anda:** 08 dan 11

```text
Draw ONE single full-body character in ONE pose. This is frame 7 of 8 of a run cycle: PASSING, near leg swings past the far leg.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- FAR leg: standing leg, almost straight under the body, foot FLAT on the ground.
- NEAR leg: swinging forward PAST the standing leg, knee bent sharply and pointing right, heel close to the buttocks, foot off the ground.
- Both arms: close to the body, elbows bent 90 degrees, forearms pointing forward, almost overlapping.
- The legs are close together in this frame, NOT spread apart.
- The body is tall and upright, leaning forward only about 13 degrees.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Adegan 8. Kaki JAUH menolak, lutut DEKAT naik

![Pose 8](referensi_lari/pose_8.png)

- **Lampirkan:** 1) `referensi_lari/hero_samping.png`, 2) `referensi_lari/pose_8.png`
- **Simpan sebagai:** `assets/run_8.png`
- **Setara dengan nomor di lembar Anda:** 09

```text
Draw ONE single full-body character in ONE pose. This is frame 8 of 8 of a run cycle: PUSH OFF from the far leg.

Image 1 is the CHARACTER: copy the face, hair, costume and colors.
Image 2 is the POSE GUIDE: copy the exact angle of every leg, arm, foot and the body. In the guide, ORANGE limbs are NEAR the camera and BLUE limbs are FAR from the camera, behind the body. The colors are only labels, do not paint them on the character.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty, loose fists.

Pose, strict side view, running to the RIGHT:
- FAR leg: pushes off BEHIND the body, stretched back to the left, heel lifted, only the TOES touch the ground.
- NEAR leg: knee driven HIGH in front, thigh almost horizontal, shin hanging straight down, foot off the ground.
- FAR arm: swings FORWARD, elbow bent, fist at chin height in front.
- NEAR arm: swings BACK, elbow pointing behind the body.
- This is the highest and most powerful pose: the body is stretched and leans forward about 13 degrees.

Draw the FAR leg and FAR arm slightly darker than the near ones, so the two legs are easy to tell apart.
The scarf tail and headband tails fly back to the LEFT.

Framing: square 1:1 image, whole body visible. Keep the character's head the same size and the same scale as in Image 2, with the lowest foot at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no speed lines, no text. Do not use green in the character.
```

---

## Kalau masih meleset

Kirim kalimat ini di percakapan yang sama:

| Masalah | Kalimat koreksi |
|---|---|
| Pose tidak mengikuti panduan | `Ignore your previous pose. Trace the limb angles of Image 2 exactly, keep the character design.` |
| Kaki yang di depan salah | `Swap the legs: the leg in front must be the one shown in front in Image 2, with the same near and far order.` |
| Badan menghadap kamera | `Turn the body to a strict side profile facing right. Only one eye is visible.` |
| Ada lebih dari satu karakter | `Draw only one character, one pose, no sprite sheet.` |
| Anggota badan ikut oranye atau biru | `Remove the orange and blue colors, use the costume colors from Image 1.` |
| Memegang pedang | `Both hands are empty fists. The sword stays sheathed.` |

## Periksa sebelum lanjut

- Adegan 1 dan 5: sama-sama melangkah lebar, tetapi kaki yang di depan **berbeda**.
- Adegan 3 dan 7: kedua kaki **rapat**, tidak terbuka.
- Adegan 4 dan 8: satu lutut **terangkat tinggi** di depan.
- Ukuran kepala kira-kira sama di semua adegan. Selisih kecil bisa dirapikan saat dipasang ke game.
