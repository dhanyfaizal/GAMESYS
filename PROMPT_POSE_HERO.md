# Prompt pose hero: serang, lompat, slide, terluka, menang

Ada **11 pose**, yaitu semua pose yang di dalam game masih memakai kostum lama. Lari dan idle tidak perlu dibuat lagi.

## Cara memakai

1. Untuk tiap pose, lampirkan **dua gambar dengan urutan ini**: pertama `referensi_pose/hero.png`, kedua gambar panduan pose itu.
2. Salin prompt-nya dan buat **satu gambar per prompt**, rasio 1:1.
3. Buka percakapan baru untuk tiap pose, supaya pose sebelumnya tidak terbawa.
4. Simpan di folder `assets/` dengan nama yang tertulis. Boleh `.png` atau `.jpg`.

Mulailah dari **Serangan 2**. Kalau wajah, kostum, dan pedangnya sudah pas, lanjutkan ke pose lain. Kalau waktunya terbatas, dahulukan tiga serangan, lompat, dan jatuh, karena paling sering terlihat.

Dua hal yang sengaja berbeda dari prompt lari:

- **Hero digambar lebih kecil di kanvas**, supaya pedangnya muat. Pakai `referensi_pose/hero.png`, bukan `hero_samping.png`.
- **Jejak tebasan dan debu tidak digambar**, karena game sudah membuatnya sendiri.

![Hero](referensi_pose/hero.png)

| No | Pose | Simpan sebagai |
|---|---|---|
| 1 | Serangan 1: ancang-ancang | `assets/hero_serang_1.png` |
| 2 | Serangan 2: tebasan | `assets/hero_serang_2.png` |
| 3 | Serangan 3: akhir tebasan | `assets/hero_serang_3.png` |
| 4 | Serangan di udara | `assets/hero_serang_udara.png` |
| 5 | Lompat naik | `assets/hero_lompat.png` |
| 6 | Jatuh turun | `assets/hero_jatuh.png` |
| 7 | Mendarat | `assets/hero_mendarat.png` |
| 8 | Slide | `assets/hero_slide.png` |
| 9 | Terluka | `assets/hero_terluka.png` |
| 10 | Kalah | `assets/hero_kalah.png` |
| 11 | Menang | `assets/hero_menang.png` |

---

## 1. Serangan 1: ancang-ancang

![Panduan](referensi_pose/pose_serang_1.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_serang_1.png`
- **Simpan sebagai:** `assets/hero_serang_1.png`

```text
Draw ONE single full-body character in ONE pose: ATTACK WIND-UP, the moment before a sword slash.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
Exactly ONE sword, drawn from the scabbard: straight silver blade about as long as his arm, silver crossguard, brown grip, round silver pommel. The scabbard on the FAR hip is EMPTY: no hilt at the belt, only the tip of the brown scabbard shows behind the body.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Both hands grip ONE sword, pulled BACK to the left side of the body at hip height. The blade points back to the left and up.
- FAR arm: crosses in front of the belly to reach the grip.
- Legs: wide low stance. FAR foot forward (right), NEAR foot back (left), both feet FLAT on the ground, knees bent.
- Torso twisted back, ready to swing. Eyes focused to the right, teeth clenched.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body and the whole sword are visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 2. Serangan 2: tebasan

![Panduan](referensi_pose/pose_serang_2.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_serang_2.png`
- **Simpan sebagai:** `assets/hero_serang_2.png`

```text
Draw ONE single full-body character in ONE pose: SLASH, the moment the sword hits.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
Exactly ONE sword, drawn from the scabbard: straight silver blade about as long as his arm, silver crossguard, brown grip, round silver pommel. The scabbard on the FAR hip is EMPTY: no hilt at the belt, only the tip of the brown scabbard shows behind the body.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Both hands grip ONE sword, arms extended FORWARD to the right at chest height. The blade points forward to the right and up, about 40 degrees.
- Legs: long lunge. FAR leg in front with knee bent, foot FLAT. NEAR leg stretched straight behind, toes on the ground.
- Torso leans forward about 20 degrees. Mouth open, shouting.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body and the whole sword are visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 3. Serangan 3: akhir tebasan

![Panduan](referensi_pose/pose_serang_3.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_serang_3.png`
- **Simpan sebagai:** `assets/hero_serang_3.png`

```text
Draw ONE single full-body character in ONE pose: FOLLOW-THROUGH, right after the slash.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
Exactly ONE sword, drawn from the scabbard: straight silver blade about as long as his arm, silver crossguard, brown grip, round silver pommel. The scabbard on the FAR hip is EMPTY: no hilt at the belt, only the tip of the brown scabbard shows behind the body.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Both hands grip ONE sword, arms lowered in front of the body at waist height. The blade points forward to the right and slightly up, about 25 degrees.
- Legs: same long lunge as a slash. FAR leg in front with knee bent, NEAR leg stretched behind, both feet on the ground.
- Torso leans forward about 10 degrees. Mouth closed, eyes focused to the right.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body and the whole sword are visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 4. Serangan di udara

![Panduan](referensi_pose/pose_serang_udara.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_serang_udara.png`
- **Simpan sebagai:** `assets/hero_serang_udara.png`

```text
Draw ONE single full-body character in ONE pose: AIR SLASH, attacking in the middle of a jump.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
Exactly ONE sword, drawn from the scabbard: straight silver blade about as long as his arm, silver crossguard, brown grip, round silver pommel. The scabbard on the FAR hip is EMPTY: no hilt at the belt, only the tip of the brown scabbard shows behind the body.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- NEAR arm: elbow back, the hand beside the body holds the sword. The blade crosses in front of the belly and points forward to the right and down.
- FAR arm: bent in front of the chest.
- Legs: both feet OFF the ground. FAR knee pulled up in front, NEAR leg trailing behind with the knee slightly bent.
- Torso leans forward about 20 degrees. Mouth open, shouting.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body and the whole sword are visible with empty space on every side. The character is in the air: leave a clear gap below the feet.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 5. Lompat naik

![Panduan](referensi_pose/pose_lompat.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_lompat.png`
- **Simpan sebagai:** `assets/hero_lompat.png`

```text
Draw ONE single full-body character in ONE pose: JUMP, rising up.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
The sword stays sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- FAR arm: fist raised up in front, above the shoulder.
- NEAR arm: bent, swinging back beside the body.
- Legs: both feet OFF the ground. FAR knee pulled up high in front, NEAR leg stretched down and back, toes pointing down.
- Body stretched upward, leaning forward about 10 degrees. Confident smile, eyes looking up to the right.
- The scarf tail and headband tails trail DOWN and to the left.

Draw the FAR arm and FAR leg slightly darker than the near ones.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body is visible with empty space on every side. The character is in the air: leave a clear gap below the feet.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 6. Jatuh turun

![Panduan](referensi_pose/pose_jatuh.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_jatuh.png`
- **Simpan sebagai:** `assets/hero_jatuh.png`

```text
Draw ONE single full-body character in ONE pose: FALL, coming down from a jump.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
The sword stays sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Both arms: spread out away from the body, one forward and one back, hands open, for balance.
- Legs: both feet OFF the ground, knees slightly bent, feet reaching down and forward, ready to land.
- Body almost upright. Eyes looking down to the right, focused face.
- The scarf tail and headband tails fly UP and to the left.

Draw the FAR arm and FAR leg slightly darker than the near ones.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body is visible with empty space on every side. The character is in the air: leave a clear gap below the feet.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 7. Mendarat

![Panduan](referensi_pose/pose_mendarat.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_mendarat.png`
- **Simpan sebagai:** `assets/hero_mendarat.png`

```text
Draw ONE single full-body character in ONE pose: LANDING, absorbing the impact.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
The sword stays sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Legs: deep crouch. FAR foot FLAT on the ground in front, NEAR knee close to the ground, NEAR toes on the ground behind.
- FAR hand touches the ground in front. NEAR arm stretched back for balance.
- Torso leans forward about 35 degrees, head up, eyes looking right.
- The body is compact and low, about 65% of the standing height.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body is visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 8. Slide

![Panduan](referensi_pose/pose_slide.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_slide.png`
- **Simpan sebagai:** `assets/hero_slide.png`

```text
Draw ONE single full-body character in ONE pose: SLIDE, sliding along the ground to dodge.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
The sword stays sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Body low and leaning BACK to the left, hips close to the ground.
- FAR leg: stretched straight FORWARD to the right, heel sliding on the ground.
- NEAR leg: folded, knee bent, shin on the ground under the body.
- NEAR hand touches the ground behind the body. FAR arm stretched forward for balance.
- Head up, eyes looking right. The whole body is about 55% of the standing height.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body is visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 9. Terluka

![Panduan](referensi_pose/pose_terluka.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_terluka.png`
- **Simpan sebagai:** `assets/hero_terluka.png`

```text
Draw ONE single full-body character in ONE pose: HURT, knocked back by a hit.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
The sword stays sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg. Both hands are empty.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Torso thrown BACK to the left about 15 degrees, head tilted back.
- Both arms: thrown up in front of the body, elbows bent, hands open.
- Legs: NEAR foot on the ground carrying the weight, FAR foot lifted a little in front.
- Eyes shut tight, teeth clenched in pain. No blood, no stars.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body is visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 10. Kalah

![Panduan](referensi_pose/pose_kalah.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_kalah.png`
- **Simpan sebagai:** `assets/hero_kalah.png`

```text
Draw ONE single full-body character in ONE pose: DEFEATED, sitting exhausted on the ground.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
Exactly ONE sword, lying on the ground: straight silver blade about as long as his arm, silver crossguard, brown grip, round silver pommel. The scabbard on the FAR hip is EMPTY: no hilt at the belt.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- Sitting on the ground, facing right. One knee raised, the other leg stretched forward on the ground.
- Head hanging down, eyes closed, shoulders dropped.
- FAR arm rests on the raised knee. NEAR hand lies on the ground beside the sword.
- The sword lies FLAT on the ground in front, blade pointing right.
- The whole body is about 60% of the standing height. No blood.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body and the whole sword are visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## 11. Menang

![Panduan](referensi_pose/pose_menang.png)

- **Lampirkan:** 1) `referensi_pose/hero.png`, 2) `referensi_pose/pose_menang.png`
- **Simpan sebagai:** `assets/hero_menang.png`

```text
Draw ONE single full-body character in ONE pose: VICTORY, celebrating.

Image 1 is the CHARACTER: copy the face, hair, costume, colors and the exact size of the character.
Image 2 is the POSE GUIDE, a gray picture: copy only the body pose and the direction. Do not copy its gray colors, its costume, or any motion arc, dust or sparkle in it. If the guide and the text differ, follow the text.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, the NEAR hip has two brown leather pouches, and one small pouch is strapped to the NEAR thigh.
Exactly ONE sword, drawn from the scabbard: straight silver blade about as long as his arm, silver crossguard, brown grip, round silver pommel. The scabbard on the FAR hip is EMPTY: no hilt at the belt, only the tip of the brown scabbard shows behind the body.

NEAR means close to the camera, FAR means away from the camera, behind the body.
Pose, side view, facing RIGHT:
- NEAR arm: stretched straight UP, holding the sword high, blade pointing up.
- FAR arm: bent, fist clenched happily at chest height.
- Legs: standing straight, feet a little apart, both FLAT on the ground.
- Chest up, big happy open smile. The body is turned slightly toward the camera, the face still looks to the right.

Draw the FAR arm and FAR leg slightly darker than the near ones.
The scarf tail and headband tails point to the LEFT.

Framing: square 1:1 image. Keep the head exactly the same size as in Image 1, do not zoom in. The whole body and the whole sword are visible with empty space on every side. The lowest point of the body is at 92% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as Image 1.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no dust, no slash effect, no speed lines, no text. Do not use green in the character.
```

---

## Kalau masih meleset

Kirim kalimat ini di percakapan yang sama:

| Masalah | Kalimat koreksi |
|---|---|
| Ada dua pedang | `There is only ONE sword. Remove the hilt at the belt, the scabbard is empty.` |
| Pedang terpotong tepi gambar | `Keep the same character size, but move him so the whole sword is inside the image.` |
| Hero terlalu besar | `Make the head exactly the same size as in Image 1. Do not zoom in.` |
| Menghadap kiri | `Mirror the character so he faces RIGHT, keep the emblem on the shoulder near the camera.` |
| Ada jejak tebasan atau debu | `Remove every slash arc, dust and spark. Only the character and the sword.` |
| Hasilnya abu-abu | `Use the costume colors from Image 1. Image 2 is only for the pose.` |

## Periksa sebelum lanjut

- Emblem kuning-biru terlihat di bahu yang dekat kamera.
- Pada pose serang dan menang hanya ada **satu** pedang.
- Ukuran kepala kira-kira sama di semua gambar.
- Pada lompat, jatuh, dan serangan udara, kedua kaki tidak menyentuh tanah.
