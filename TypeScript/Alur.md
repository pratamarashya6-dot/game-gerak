Berikut alur penjelasan kode program **FRUIT CATCH – Fantasy Galaxy** yang bisa kamu gunakan untuk presentasi di depan guru atau teman sekelompok.

Saya susun dari awal program dijalankan sampai permainan berakhir, supaya penjelasannya runtut dan mudah dipahami.

# 🌌 ALUR PENJELASAN PROGRAM FRUIT CATCH

## 1. Penjelasan konsep game

Pertama, jelaskan tujuan dari game yang dibuat.

"FRUIT CATCH adalah permainan menangkap buah yang berjatuhan dari atas menggunakan keranjang. Pemain harus menggerakkan keranjang ke kiri dan kanan untuk menangkap buah sebanyak mungkin. Setiap buah yang berhasil ditangkap akan mendapatkan 10 poin."

## 2. Struktur file program

Jelaskan terlebih dahulu fungsi dari masing-masing file.

| File | Fungsi |
|---|---|
| `Buah.html` | Membuat struktur tampilan game, seperti judul, tombol, papan skor, dan canvas. |
| `style.css` | Mengatur desain game, warna, background Fantasy Galaxy, dan tampilan leaderboard. |
| `gameFruits.ts` | Mengatur logika permainan menggunakan TypeScript. |
| `gameFruits.js` | Hasil kompilasi TypeScript yang dijalankan oleh browser. |
| `tsconfig.json` | Mengatur proses kompilasi TypeScript menjadi JavaScript. |

## 3. Deklarasi variabel

Selanjutnya, jelaskan variabel yang digunakan dalam permainan.

Contohnya:

```typescript
let score = 0;
let level = 1;
let missed = 0;

let gameOver = true;

let fruits = [];
```

Penjelasannya:

- `score` digunakan untuk menyimpan jumlah nilai pemain.
- `level` digunakan untuk menentukan tingkat permainan.
- `missed` digunakan untuk menghitung jumlah buah yang terlewat.
- `gameOver` digunakan untuk mengetahui apakah permainan sudah berakhir.
- `fruits` digunakan untuk menyimpan kumpulan buah yang muncul.

## 4. Sistem kontrol keranjang

Jelaskan bagaimana pemain menggerakkan keranjang.

Program menggunakan event keyboard:

```typescript
document.addEventListener("keydown", ...)
document.addEventListener("keyup", ...)
```

Penjelasannya:

- `keydown` mendeteksi ketika tombol keyboard ditekan.
- `keyup` mendeteksi ketika tombol keyboard dilepaskan.
- Tombol panah kiri dan kanan digunakan untuk menggerakkan keranjang.
- Tombol A dan D juga bisa digunakan sebagai alternatif.

## 5. Sistem background permainan

Bagian ini menjelaskan tampilan Fantasy Galaxy.

Program menggunakan fungsi:

```typescript
function drawBackground()
```

Fungsi ini bertugas menggambar latar belakang permainan, seperti:

- Langit luar angkasa.
- Bintang-bintang yang berkedip.
- Planet bercincin.
- Efek nebula berwarna ungu dan biru.

Sementara itu, fungsi `drawBasket()` digunakan untuk menggambar keranjang pemain.

## 6. Sistem munculnya buah secara acak

Jelaskan fungsi:

```typescript
function createFruit()
```

Fungsi ini bertugas membuat buah baru dengan posisi horizontal yang acak.

Jenis buah yang tersedia antara lain:
- Apel 🍎
- Jeruk 🍊
- Anggur 🍇
- Stroberi 🍓
- Pisang 🍌
- Semangka 🍉

Setiap buah memiliki posisi, ukuran, dan kecepatan jatuh masing-masing.

## 7. Sistem pergerakan dan penangkapan buah

Bagian ini merupakan inti dari permainan.

Program menggunakan dua fungsi:

```typescript
function moveBasket()
```

Untuk menggerakkan keranjang.

```typescript
function moveFruits()
```

Untuk menggerakkan buah sekaligus memeriksa apakah buah berhasil ditangkap atau terlewat.

Ketika buah menyentuh area keranjang, program akan menambahkan 10 poin.

Namun, ketika buah jatuh melewati batas bawah permainan, jumlah buah yang terlewat akan bertambah satu.

## 8. Sistem score dan level

Jelaskan fungsi:

```typescript
function updateScore()
```

Setiap pemain berhasil menangkap buah, skor akan bertambah 10 poin.

Level akan meningkat setiap pemain memperoleh 100 poin.

Contohnya:

| Score | Level |
|---:|---:|
| 0–90 | Level 1 |
| 100–190 | Level 2 |
| 200–290 | Level 3 |
| 300–390 | Level 4 |
| 400–490 | Level 5 |

Semakin tinggi level, semakin cepat buah jatuh dan semakin cepat buah baru bermunculan.

## 9. Sistem Game Over

Jelaskan fungsi:

```typescript
function endGame()
```

Permainan akan berakhir ketika pemain gagal menangkap buah sebanyak 5 kali.

Ketika Game Over terjadi, program akan menampilkan:
- Nama pemain.
- Total skor.
- Level terakhir.
- Jumlah buah yang terlewat.
- Alasan mengapa permainan berakhir.

Pemain juga diberikan tombol untuk mengulang permainan.

## 10. Sistem leaderboard

Jelaskan dua fungsi berikut:

```typescript
function saveLeaderboard()
```

Digunakan untuk menyimpan nama pemain dan skor yang diperoleh.

```typescript
function showLeaderboard()
```

Digunakan untuk menampilkan lima pemain dengan skor tertinggi.

Program menggunakan `localStorage` agar data skor tetap tersimpan meskipun browser ditutup.

## 11. Game Loop

Ini merupakan bagian yang mengatur jalannya permainan secara terus-menerus.

Program menggunakan:

```typescript
requestAnimationFrame(gameLoop);
```

Fungsi `gameLoop()` akan menjalankan beberapa proses secara berulang:

1. Menggambar background.
2. Menggerakkan keranjang.
3. Menggerakkan buah.
4. Menggambar buah.
5. Menggambar keranjang.
6. Membuat buah baru.

Proses tersebut terus berulang sampai pemain mengalami Game Over.

---

# 🔄 ALUR KERJA GAME SECARA KESELURUHAN

Supaya lebih mudah dipahami, berikut urutan jalannya program:

```text
       MULAI
         |
         v
   Buka Halaman Game
         |
         v
    Masukkan Nama
         |
         v
     Klik START
         |
         v
   Inisialisasi Game
         |
         v
   Background Muncul
         |
         v
    Buah Bermunculan
         |
         v
  Pemain Menggerakkan
       Keranjang
         |
         v
   Apakah Buah Tertangkap?
       /          \
     YA            TIDAK
     |               |
     v               v
 Score +10       Buah Terlewat
     |               |
     v               v
 Level Naik       Missed +1
 jika skor           |
 mencapai 100        v
     |          Missed = 5?
     |            /     \
     |          YA       TIDAK
     |          |          |
     |          v          |
     |       GAME OVER     |
     |          |          |
     |          v          |
     |      Simpan Skor    |
     |          |          |
     |          v          |
     |      Leaderboard    |
     |                     |
     +------ Ulangi <------+
```

# 🎤 Tips Urutan Presentasi

Ketika menjelaskan program kepada guru, gunakan urutan berikut agar tidak bingung:

| Urutan | Materi yang Dijelaskan |
|---|---|
| 1 | Pengertian dan tujuan game |
| 2 | Struktur file program |
| 3 | Variabel dan tipe data |
| 4 | Kontrol keyboard |
| 5 | Background dan desain |
| 6 | Pembuatan buah secara acak |
| 7 | Pergerakan keranjang dan buah |
| 8 | Sistem score dan level |
| 9 | Game Over |
| 10 | Leaderboard |
| 11 | Game Loop |

**Saran saya:** Berikan perhatian lebih pada bagian `moveFruits()`, `updateScore()`, `endGame()`, dan `gameLoop()`. Empat bagian tersebut merupakan inti mekanisme permainan FRUIT CATCH.

Dengan urutan ini, kamu bisa menjelaskan program mulai dari tampilan awal, proses permainan, sampai penyimpanan skor tanpa melompat-lompat antarbagian kode.