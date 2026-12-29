# Prompt Gemini untuk gambar Fanafa

Setiap prompt di bawah sudah lengkap. Salin satu kotak, tempel ke Gemini, lalu simpan hasilnya dengan nama file yang tertulis. Prompt memakai bahasa Inggris karena istilah fotografinya lebih baku.

## Paling disarankan: pakai jaket dan kaos Fanafa sendiri

Gambar buatan AI menampilkan jaket yang tidak ada di toko, sehingga pembeli bisa salah mengira. Untuk enam jaket dan kaos, foto dulu produk aslinya dengan ponsel (digantung, dekat jendela, tanpa flash). Unggah fotonya ke Gemini bersama prompt ini:

```text
Use the garment in the uploaded photo exactly as it is. Keep its colour, cut, pockets, zipper, stitching and fabric unchanged. Do not invent new details. Only replace the surroundings: hang it on a plain hanger in front of a smooth light grey seamless studio wall, front view, centred, whole garment visible, filling about 80 percent of the frame height, soft side light from the left with a gentle shadow. Photorealistic product photograph. No text, no watermark. Aspect ratio 4:5.
```

Bandingkan hasilnya dengan jaket asli sebelum dipasang. Cek jumlah saku, bentuk kerah, dan warnanya.

## Cara memasang gambar baru

1. Simpan hasil Gemini di `assets/foto/` dengan nama yang sama, misalnya `bomber.png`.
2. Ubah ke WebP supaya halaman tetap ringan. Jalankan dari folder `fanafa`:

```bash
cwebp -q 78 -resize 1200 0 assets/foto/bomber.png -o assets/foto/bomber.webp
```

3. Muat ulang halaman. Gambar lama tertimpa, jadi salin dulu kalau masih ingin disimpan.

Khusus nomor 3 (ritsleting), bagian hijaunya harus dipotong dulu.

## Adegan pembuka

### 1. Pembuka: jas hujan di jalan berkabut

File: `jalan.webp` · Rasio: 3:2

Sepertiga atas harus kosong, karena tulisan besar "fanafa" duduk di sana.

```text
A person in a bright yellow hooded raincoat (#F5C324) stands on an empty wet asphalt road, seen from the side, hands in pockets, the hood hides the face completely. Misty green trees on both sides, overcast morning after heavy rain, muted grey-green tones so the yellow raincoat is the only strong colour. The person stands exactly in the centre, full height from knees to hood in the lower two thirds. The upper third is empty fog, kept clear for a large title. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 3:2.
```

### 2. Jas hujan dari dekat

File: `jashujan.webp` · Rasio: 2:3

Buat di percakapan Gemini yang sama dengan nomor 1 supaya jas hujannya sama.

```text
The same person in the same bright yellow hooded raincoat, now seen from behind at close range, from mid-back to the top of the hood. Wet rubberised fabric with raindrops and natural creases. An old town street is out of focus in front of them, cold blue-grey evening light. The hood is centred in the middle of the frame, with empty blurred street above it. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 2:3.
```

### 3. Ritsleting jaket terbuka

File: `celah.webp` · Rasio: 2:3

Warna hijau itu disengaja. Bagian hijau dipotong menjadi lubang tembus pandang, lalu kaos putih terlihat di baliknya.

```text
Extreme close-up of a black leather jacket with a heavy brass metal zipper, perfectly vertical and centred. The zipper pull sits in the upper quarter. Below the pull the zipper is open, and the gap widens evenly towards the bottom edge. The gap between the teeth is filled with one flat, even, pure green colour (#00FF00) with no shadow and no reflection. Low-key side light on the leather grain, almost black at the left and right edges. The zipper pull is plain metal with no engraving. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 2:3.
```

### 4. Kaos putih di balik jaket

File: `kaos.webp` · Rasio: 1:1

```text
A plain white cotton T-shirt worn by a person, front view, cropped from just below the chin to the hips so no face is visible, arms relaxed at the sides. Bright morning light, softly blurred light room behind. The chest is centred and fills the middle of the frame. Clean white fabric with a few natural folds. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 5. Rak baju

File: `rak.webp` · Rasio: 3:2

```text
A row of plain cotton T-shirts on black hangers on a clothing rail, seen at a slight angle from the front, in red, white, black, yellow (#F5C324), burgundy, mustard and dark grey. Pure white background. The shirts fill the full width of the frame, hangers near the top edge, sharp focus on the middle shirts. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 3:2.
```

## Enam jaket

### 6. Windbreaker

File: `windbreaker.webp` · Rasio: 4:5

```text
Studio product photograph of one lightweight windbreaker jacket, on a plain hanger, front view, whole garment visible from collar to hem, centred, filling about 80 percent of the frame height. Thin crisp nylon, full-length zip, hood with drawcord, elastic cuffs, light passes slightly through the fabric. Background: smooth seamless wall in pale cool grey, soft side light from the left, gentle shadow on the wall. No person. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 7. Denim

File: `denim.webp` · Rasio: 4:5

```text
Studio product photograph of one classic blue denim trucker jacket, on a plain hanger, front view, whole garment visible from collar to hem, centred, filling about 80 percent of the frame height. Mid-blue washed cotton denim, two chest pockets with flaps, metal buttons with no engraving, contrast orange stitching. Background: smooth seamless wall in warm off-white, soft side light from the left, gentle shadow on the wall. No person. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 8. Bomber

File: `bomber.webp` · Rasio: 4:5

```text
Studio product photograph of one rust-brown satin bomber jacket, on a plain hanger, front view, whole garment visible from collar to hem, centred, filling about 80 percent of the frame height. Smooth nylon satin with soft sheen, ribbed collar, cuffs and hem, front zip, small zip pocket on the left sleeve. Background: smooth seamless wall in light grey, soft side light from the left, gentle shadow on the wall. No person. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 9. Varsity

File: `varsity.webp` · Rasio: 4:5

```text
Studio product photograph of one varsity jacket, on a plain hanger, front view, whole garment visible from collar to hem, centred, filling about 80 percent of the frame height. Dark green wool body, cream leather sleeves, striped ribbed collar, cuffs and hem, snap buttons, no letters or patches. Background: smooth seamless wall in pale beige, soft side light from the left, gentle shadow on the wall. No person. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 10. Parka

File: `parka.webp` · Rasio: 4:5

```text
Studio product photograph of one long olive green parka, on a plain hanger, front view, whole garment visible from collar to hem, centred, filling about 80 percent of the frame height. Heavy cotton canvas, large hood with faux fur trim, drawstring waist, four big flap pockets, mid-thigh length. Background: smooth seamless wall in light stone grey, soft side light from the left, gentle shadow on the wall. No person. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 11. Puffer

File: `puffer.webp` · Rasio: 4:5

```text
Studio product photograph of one black down puffer jacket, on a plain hanger, front view, whole garment visible from collar to hem, centred, filling about 80 percent of the frame height. Thick horizontal quilted baffles that look full and light, high collar, matte nylon, front zip. Background: smooth seamless wall in very light grey, soft side light from the left, gentle shadow on the wall. No person. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

## Kaos

### 12. Kaos terlipat

File: `lipat.webp` · Rasio: 4:5

```text
Top-down photograph of neatly folded plain T-shirts arranged in two loose columns on a dark wooden table: red, black, white, navy, burgundy and yellow. Even spacing, soft light from the upper left, short natural shadows. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 13. Kaos untuk panduan ukuran

File: `ukur.webp` · Rasio: 1:1

Garis ukur A, B, dan C digambar halaman di atas foto ini. Kalau posisi kaosnya berbeda dari foto sekarang, garisnya perlu digeser.

```text
Top-down flat lay of one plain white short-sleeve T-shirt laid completely flat and symmetrical on a light grey background (#E2E2E2), sleeves spread, collar at the top, fully inside the frame with even margins. Very soft shadow. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 14. Tumpukan kaos

File: `tumpuk.webp` · Rasio: 2:3

```text
A tall stack of folded plain cotton T-shirts in earthy and muted colours, seen straight from the side at eye level, so the thickness of each folded layer is clearly visible. Plain light background. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 2:3.
```

## Model dan kerah kaos

### 15. O-neck

File: `oneck.webp` · Rasio: 4:5

Foto ini tampil paling besar di halaman.

```text
Product photograph of one plain white T-shirt with a round ribbed crew neck, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. The shirt hangs on a white hanger. Background: dark grey concrete wall, soft side light. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 4:5.
```

### 16. V-neck

File: `vneck.webp` · Rasio: 1:1

```text
Product photograph of one plain heather blue T-shirt with a clean V-shaped neckline, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. Worn by a person, the point of the V sits just below the collarbone. Background: bright open sky, out of focus. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 17. Polo

File: `polo.webp` · Rasio: 1:1

```text
Product photograph of one plain white pique polo shirt, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. Folded collar, short placket with two white buttons, ribbed sleeve ends. The shirt hangs on a wooden hanger. Background: off-white wall, soft daylight. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 18. Henley

File: `henley.webp` · Rasio: 1:1

```text
Product photograph of one black henley shirt, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. Round neckline with no folded collar, and a short placket with four small buttons, the top button open. Worn by a person. Background: very light grey studio wall. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 19. Ringer

File: `ringer.webp` · Rasio: 1:1

```text
Product photograph of one off-white ringer T-shirt, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. The ribbed neckline and both sleeve ends are dark navy, the body is one plain colour with no print. Worn by a person, both sleeve ends inside the frame. Background: sunny street, out of focus, slightly faded 1970s colours. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 20. Pocket tee

File: `pocket.webp` · Rasio: 2:1

Kalau rasio 2:1 tidak tersedia, pilih 16:9. Halaman memotong sisanya.

```text
Product photograph of one plain white T-shirt with one small dark red patch pocket on the wearer's left chest, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. Worn by a person under an open black leather jacket, one hand holds the jacket open so the pocket is visible. Background: old brick wall, out of focus. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 2:1.
```

### 21. Turtleneck

File: `turtleneck.webp` · Rasio: 2:1

Kalau rasio 2:1 tidak tersedia, pilih 16:9. Halaman memotong sisanya.

```text
Product photograph of one row of five fine-knit turtleneck tops on hangers, in cream, red, yellow, dark green and purple, front view, cropped from the neck to the waist so the collar is large and clearly visible in the upper third. The folded high collars stand up and are clearly visible, the cream one is closest and in sharp focus. Background: soft grey, out of focus. No face visible. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 2:1.
```

## Bahan kaos

Foto bahan paling baik diambil dari kain asli Fanafa. Gambar AI hanya contoh tampilan, bukan bukti bahan.

### 22. Cotton combed

File: `combed.webp` · Rasio: 2:3

```text
Extreme macro photograph of smooth mustard-yellow combed cotton jersey knit, fine even V-shaped stitches, almost no loose fibres. The fabric fills the whole frame edge to edge with one soft diagonal fold, raking side light that shows every loop and fibre, no background visible, no seams. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 2:3.
```

### 23. Cotton carded

File: `carded.webp` · Rasio: 1:1

```text
Extreme macro photograph of beige carded cotton jersey knit, slightly uneven yarn thickness, visible short fuzzy fibres on the surface. The fabric fills the whole frame edge to edge with one soft diagonal fold, raking side light that shows every loop and fibre, no background visible, no seams. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 24. Bamboo atau modal

File: `bamboo.webp` · Rasio: 1:1

```text
Extreme macro photograph of navy blue bamboo viscose jersey knit, very soft and drapey with a subtle silky sheen. The fabric fills the whole frame edge to edge with one soft diagonal fold, raking side light that shows every loop and fibre, no background visible, no seams. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 25. CVC dan TC

File: `cvc.webp` · Rasio: 1:1

```text
Extreme macro photograph of heather grey cotton-polyester blend jersey knit, mixed light and dark fibres in every stitch. The fabric fills the whole frame edge to edge with one soft diagonal fold, raking side light that shows every loop and fibre, no background visible, no seams. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 26. Rayon

File: `rayon.webp` · Rasio: 1:1

```text
Extreme macro photograph of olive green rayon fabric, thin, flowing in liquid folds, soft sheen. The fabric fills the whole frame edge to edge with one soft diagonal fold, raking side light that shows every loop and fibre, no background visible, no seams. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

### 27. Polyester atau dry fit

File: `dryfit.webp` · Rasio: 1:1

```text
Extreme macro photograph of bright blue polyester sports fabric with rows of tiny round ventilation holes, smooth and slightly shiny. The fabric fills the whole frame edge to edge with one soft diagonal fold, raking side light that shows every loop and fibre, no background visible, no seams. Photorealistic editorial fashion photograph, real camera look, natural soft light, true-to-life colours, real fabric texture with visible weave and stitching, fine film grain. No text, no logos, no brand labels, no watermark. Not a 3D render, not an illustration. Aspect ratio 1:1.
```

## Video untuk adegan pembuka (Veo di Gemini)

Halaman sekarang memakai foto yang digerakkan oleh scroll. Kalau ingin film sungguhan, buat tiga klip ini. Unggah gambar yang disebut sebagai frame awal, dan sebagai frame akhir kalau pilihan itu tersedia. File MP4 belum bisa langsung ditaruh di folder: halamannya harus disambungkan dulu ke film.

**Klip A, dari jalan ke punggung jas hujan.** Frame awal: `jalan`. Frame akhir: `jashujan`.

```text
One continuous shot, no cuts. The camera moves slowly and steadily forward along the wet road and arcs around behind the person in the yellow raincoat until the back of the hood fills the middle of the frame. The person stands still. Light rain falls, fog drifts slowly. Constant camera speed, no shake, no zoom jumps. Photorealistic, natural overcast light. No text, no logos. No dialogue, no music. 16:9.
```

**Klip B, ritsleting terbuka.** Frame akhir: `celah`.

```text
One continuous macro shot, locked camera, no cuts. A brass zipper on a black leather jacket slides slowly from the top edge down to the bottom edge and the teeth part one by one. Behind the opening there is a plain white cotton T-shirt. Constant speed, very shallow depth of field, low-key side light. No hands visible. Photorealistic. No text, no engraving on the zipper. No dialogue, no music. 16:9.
```

**Klip C, masuk ke kaos putih.** Frame akhir: `kaos`.

```text
One continuous shot, no cuts. The camera glides slowly forward through the opening of an unzipped black leather jacket. The dark leather edges leave the frame on both sides and the shot ends on a plain white cotton T-shirt in bright morning light. Constant speed, no shake. No face visible. Photorealistic. No text, no logos. No dialogue, no music. 16:9.
```

Untuk ponsel, buat ulang ketiganya dengan mengganti `16:9` menjadi `9:16`.

## Kalau hasilnya kurang pas

Balas di percakapan yang sama, satu perubahan per pesan:

- Masih seperti 3D: `Make it look like a real photo from a full-frame camera. Add natural fabric wrinkles, uneven light and slight lens imperfections. Remove the smooth plastic look.`
- Muncul logo atau tulisan: `Remove all text, labels and logos. Keep everything else unchanged.`
- Jaket terpotong: `Zoom out so the whole garment is visible with even space around it. Keep everything else unchanged.`
- Warna jas hujan berubah: `Change only the raincoat colour to exactly #F5C324. Keep everything else unchanged.`
