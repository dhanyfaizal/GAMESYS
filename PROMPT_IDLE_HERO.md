# Idle hero bernapas

Ada tiga pilihan. Pilihan 1 sudah jadi, jadi pilihan 2 dan 3 hanya perlu kalau Anda ingin pose yang berbeda.

![Contoh idle](referensi_idle/contoh_idle.gif)

| Pilihan | Yang dibuat generator | Kelebihan |
|---|---|---|
| 1. Sudah jadi | Tidak ada | Wajah dan kostum sama persis di semua frame |
| 2. Pose siaga | 1 gambar | Pose lebih gagah, napasnya dibuat dengan cara yang sama seperti pilihan 1 |
| 3. Semua frame dari generator | 4 pose dalam 1 gambar | Bentuk badan bisa lebih bervariasi, tetapi wajah dan baju mudah berubah antar frame |

---

## Pilihan 1. Sudah jadi

Ada 12 frame transparan di `referensi_idle/`, dibuat dari `referensi_lari/hero_samping.png`. Satu tarikan dan embusan napas berlangsung 2 detik.

Kuat lemahnya gerakan bisa diubah di bagian atas `tools/make-idle.js` (`RISE`, `CHEST`, `SWAY`), lalu jalankan `node tools/make-idle.js`.

---

## Pilihan 2. Pose siaga, lalu dibuat bernapas

- **Lampirkan:** `referensi_lari/hero_samping.png`
- **Simpan sebagai:** `assets/idle_siaga.png`

```text
Draw ONE single full-body character in ONE pose: a relaxed ready stance for a 2D side-scrolling game, standing still.

The attached image is the CHARACTER: keep exactly the same face, hair, costume, colors and body proportions.

Character: young adventurer, about 4.5 heads tall, messy red-brown hair, teal headband with a silver metal plate on the forehead and two cloth tails tied at the back, teal scarf with one long tail, short brown leather jacket with elbow patches, beige tunic, diagonal chest strap, brown belt, long brown fingerless gauntlets, dark olive-brown pants with knee patches, brown cuffed boots with a buckle.
Side details: the NEAR shoulder has a metal pad with a round yellow and blue emblem, and the NEAR hip has two brown leather pouches. The sword is sheathed on the FAR hip: only its hilt shows in front of the belt, and the tip of the brown scabbard shows behind the body. The scabbard is NOT a leg.

Pose, strict side view, facing RIGHT:
- Feet shoulder-width apart: the FAR foot one step in front, the NEAR foot slightly behind. Both feet flat on the same ground line.
- Knees slightly bent, weight centered, back straight, chest relaxed.
- Both arms hang loosely with the elbows slightly bent, hands in loose fists near the hips. Both hands are empty.
- Head level, calm confident expression, mouth closed, eyes looking right.
- The headband tails and scarf tail hang softly behind the body, on the LEFT side, not touching the arm.

Framing: square 1:1 image, whole body visible, feet at 92% of the image height, top of the hair at 5% of the image height.
Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as the attached image.
Background: one flat solid chroma green (#14F00E). No ground line, no shadow, no text. Do not use green in the character.
```

---

## Pilihan 3. Empat frame napas dari generator

- **Lampirkan:** `referensi_lari/hero_samping.png`
- **Simpan sebagai:** `assets/idle_4frame.png`

```text
Draw a breathing idle animation sprite sheet: exactly 4 frames of the SAME character standing still, strict side view, facing RIGHT.

The attached image is the CHARACTER and also the POSE: keep exactly the same face, hair, costume, colors, proportions and standing pose in all 4 frames.

Layout: 4 equal square cells in a strict 2x2 grid, separated by thin straight white lines, square 1:1 image. One full body per cell, nothing crosses the cell borders. The feet are at 92% of the cell height.

IDENTICAL in all 4 cells: the feet, legs, hips, belt, sword, scabbard, pouches, face, expression and character size. They must not move or change at all. The eyes stay open and the mouth stays closed.

Only these parts change, and the change is SMALL:
1. Top left, breath out: shoulders low and relaxed, chest flat, cloth tails hanging down.
2. Top right, breathing in: chest slightly fuller, shoulders and head a little higher, cloth tails lifting slightly.
3. Bottom left, full breath: chest at its fullest, shoulders and head at their highest, about 2% of the body height above frame 1, cloth tails at their highest.
4. Bottom right, breathing out: the chest sinking, shoulders and head a little lower than in frame 3, cloth tails drifting down.

The 4 frames loop smoothly: 1, 2, 3, 4, then back to 1.

Style: 2D fantasy game sprite, clean bold dark outlines, cel shading, same colors and line weight as the attached image.
Background: one flat solid chroma green (#14F00E) in every cell. No ground line, no shadow, no text. Do not use green in the character.
```

### Kalau masih meleset

| Masalah | Kalimat koreksi |
|---|---|
| Wajah atau baju berubah antar frame | `Copy frame 1 into all 4 cells, then change only the chest, shoulders, head height and cloth tails.` |
| Kaki ikut bergerak | `The feet, legs and hips must be pixel-identical in all 4 cells.` |
| Gerakan terlalu besar | `Make the breathing much smaller. The character only breathes, it does not bend or crouch.` |
| Napas tidak terlihat | `In frame 3 raise the shoulders and head a little more and make the chest fuller. Keep frame 1 unchanged.` |
