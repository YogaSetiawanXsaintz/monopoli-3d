# Raja Kota
Game papan properti 3D orisinal (Three.js, tanpa proses build).

## Mengganti model 3D
Unggah file `.glb` ke folder di bawah lewat GitHub (Add file > Upload files), lalu Commit. GitHub menerbitkan versi baru sendiri dan pemain otomatis melihat model baru.

| Folder | Nama file |
|---|---|
| `models/karakter/` | `raka` `nala` `togi` `mika` mengganti karakter bawaan. **Nama lain menjadi karakter baru** |
| `models/negara/` | `indonesia` `malaysia` `thailand` `singapura` `china` `korea-selatan` `jepang` `filipina` `vietnam` `selandia-baru` `uae` `meksiko` `kanada` `india` `turki` `arab-saudi` `mesir` `brasil` `rusia` `swiss` `belanda` `spanyol` `italia` `jerman` `prancis` `inggris` `usa` `australia` |
| `models/petak/` | `start` `penjara` `festival` `masuk-penjara` `dana-umum` `kesempatan` |
| `models/benda/` | `dadu` `rumah` `resor` `kota` (pemandangan di tengah papan) |

- Huruf besar dan spasi boleh: `Korea Selatan.glb` tetap dikenali.
- Ukuran dan posisi disesuaikan otomatis. Model menghadap depan (+Z). Dadu: angka 1 di atas, 2 di depan, 3 di kanan.
- Hapus file = kembali ke model bawaan.
- Model berat (jutaan segitiga, Draco, tekstur besar) diringankan otomatis saat terbit. File aslinya di repo tidak diubah. Batas unggah lewat web GitHub: 25 MB per file.
- Animasi karakter dipilih dari namanya: Idle, Walk/Run, Win/Dance, Sad/Lose, Hit/Shock.

## Kalau ukuran atau arahnya kurang pas
Isi `models/atur.json`:
```json
{"negara/jepang":{"ukuran":1.2,"putar":90,"naik":0.1},"karakter/budi":{"nama":"Budi Santoso"}}
```

## Main bareng (room)
Isi `src/sambungan.js` dengan URL dan publishable key proyek Supabase. Hanya memakai Realtime Broadcast, tanpa tabel. Aturan: 2-4 pemain, host mengurutkan keputusan, pemain yang diam 60 detik atau terputus 15 detik dijalankan otomatis, dan bisa kembali ke room sampai 3 jam.

## Mengubah isi game
`src/data.js`: nama game, negara, harga, kartu, teks Indonesia/Inggris.

Mencoba di laptop: `npm i && node tools/semua.mjs && node tools/daftar.mjs && node tools/rakit.mjs && python3 -m http.server -d _site`, buka http://localhost:8000

## APK
Setiap perubahan di `main` membuat APK TEST baru di halaman Releases. APK resmi dibuat bila isi `android/rilis.txt` sama dengan versi di `package.json` dan Secrets `SIGNING_KEYSTORE_BASE64` + `SIGNING_PASSWORD` terisi.
