# Fanafa, jaket dan kaos untuk negeri dua musim

**Lihat langsung: https://indras87.github.io/fanafa/**

[![Halaman pembuka Fanafa: orang berjas hujan kuning di jalan berkabut](tangkapan/pembuka.webp)](https://indras87.github.io/fanafa/)

Situs satu halaman untuk Fanafa, toko jaket dan kaos. Ceritanya digerakkan oleh scroll: hujan di jalan berkabut, ritsleting jaket terbuka, kamera masuk ke kaos di baliknya, lalu koleksinya tampil satu per satu.

> Alamat toko, jam buka, nomor WhatsApp, dan tabel ukuran masih kosong. Foto jaket dan kaos berasal dari Unsplash, bukan produk Fanafa.

## Tampilan

| Ritsleting terbuka saat digulir | Musim hujan dan kemarau sepanjang tahun |
|---|---|
| ![Ritsleting jaket kulit terbuka dengan tulisan Buka jaketnya, ada kaosnya](tangkapan/ritsleting.webp) | ![Kalender dua belas bulan dengan hujan dan matahari yang bergerak](tangkapan/kalender.webp) |

| Enam jaket, masing-masing dengan suasananya | Tujuh model kaos, kerahnya dijahit di atas foto |
|---|---|
| ![Jaket varsity marun dengan nama besar di belakangnya](tangkapan/jaket.webp) | ![Kaos O-neck, V-neck, polo, henley, dan ringer](tangkapan/model.webp) |

| Enam bahan yang bergelombang seperti kain | Nomor benang di bawah kaca pembesar |
|---|---|
| ![Lajur kain combed, carded, bamboo, CVC, rayon, dan dry fit](tangkapan/bahan.webp) | ![Kaca pembesar memperlihatkan rajutan di atas tumpukan kaos](tangkapan/benang.webp) |

| Pemilih jaket dan kaos menurut kegiatan |
|---|
| ![Pilihan akhir pekan santai: jaket denim dan kaos rayon](tangkapan/kegiatan.webp) |

### Tablet dan ponsel

| Tablet | Pembuka | Ritsleting | Bahan |
|---|---|---|---|
| ![Galeri jaket bomber di tablet](tangkapan/tablet.webp) | ![Pembuka di ponsel](tangkapan/ponsel-pembuka.webp) | ![Adegan ritsleting di ponsel](tangkapan/ponsel-ritsleting.webp) | ![Daftar bahan kaos di ponsel](tangkapan/ponsel-bahan.webp) |

## Menjalankan

Tidak ada yang perlu dipasang selain Python. Dari folder ini:

```bash
python3 -m http.server 4173
```

Lalu buka `http://localhost:4173`. Pakai server, jangan klik dua kali `index.html`: kain yang bergelombang memakai WebGL, dan browser melarangnya membaca foto langsung dari berkas.

Setiap push ke `main` langsung menerbitkan ulang situsnya lewat GitHub Pages.

## Mengubah isi

| Yang diubah | Tempatnya |
|---|---|
| Alamat, jam, WhatsApp, Instagram, pembayaran, penukaran | bagian `id="kontak"` di `index.html`; cari tanda kurung siku seperti `[alamat toko]` |
| Tabel ukuran | cari `[tabel ukuran Fanafa, S sampai XXL]` di `index.html` |
| Cerita dan rincian tiap jaket | bagian `id="jaket"`; tebal huruf namanya diatur `data-wght` dan `font-variation-settings`, ubah keduanya |
| Model kaos dan kerahnya | bagian `id="model"`; garis jahitannya ada di `<svg>` di samping tiap foto |
| Berat kain 20s, 24s, 30s | `const GSM` di `index.html` |
| Warna | variabel `:root` di awal `<style>` |
| Foto | `assets/foto/`, ganti dengan nama file yang sama |
| Suasana tiap jaket | `SUASANA` dan `AYUN` di `assets/gerak.js` |

Untuk membuat foto baru dengan Gemini, pakai [PROMPT-GEMINI.md](PROMPT-GEMINI.md). Isinya prompt siap tempel untuk hampir setiap foto, lengkap dengan nama file dan rasionya.

Kalau foto model kaos diganti, garis jahitannya perlu digambar ulang supaya pas dengan kerah yang baru.

## Cara kerjanya

Tidak ada video dan tidak ada proses build. Adegan pembuka adalah lima foto yang digeser, diperbesar, dan dipotong sesuai posisi scroll, langsung di `index.html`.

Gerak di bagian lain ada di `assets/gerak.js`, memakai GSAP dan canvas. Gerak berulang berhenti saat bagiannya tidak terlihat atau saat tombol "Hentikan gerak" di kaki halaman ditekan. Pengunjung yang memilih gerak minimal di perangkatnya melihat halaman tanpa animasi. Tanpa GSAP, semua isi tetap tampil.

Muatan awalnya sekitar 0,5 MB: foto pembuka dan font tulisan besar didahulukan. Foto lain diunduh di latar begitu pengunjung mulai menggulir. Font, foto, dan GSAP semuanya dari situs ini sendiri.

## Lisensi

- **Foto:** Unsplash License. Nama fotografer dan catatannya ada di [KREDIT-FOTO.md](KREDIT-FOTO.md).
- **Font:** Anybody dan Hanken Grotesk, SIL Open Font License 1.1. Teksnya di [assets/font/OFL.txt](assets/font/OFL.txt).
- **GSAP:** [lisensi standar GreenSock](https://gsap.com/standard-license), gratis termasuk untuk usaha.
