# TodoList App

Aplikasi manajemen tugas berbasis web yang ringan dan responsif, dibangun menggunakan HTML, CSS, dan JavaScript murni tanpa dependensi eksternal. Data tugas disimpan secara persisten di browser melalui `localStorage`.

---

## Fitur Utama

- Tambah tugas baru melalui input teks atau menekan tombol Enter
- Tandai tugas sebagai selesai menggunakan checkbox
- Hapus tugas satu per satu
- Hapus semua tugas yang sudah selesai sekaligus
- Filter tampilan tugas: Semua, Aktif, atau Selesai
- Penghitung tugas aktif yang tersisa secara real-time
- Validasi input: minimal 3 karakter, maksimal 50 karakter
- Pesan peringatan otomatis yang tampil dan menghilang sendiri setelah 2 detik
- Tampilan tanggal dan waktu pembuatan pada setiap tugas
- Status kosong (empty state) saat tidak ada tugas yang ditampilkan
- Penyimpanan persisten menggunakan `localStorage`
- Desain responsif untuk perangkat mobile dan desktop

---

## Instalasi dan Menjalankan Proyek

Proyek ini tidak memerlukan proses instalasi atau build tool. Cukup jalankan langsung di browser.

**Langkah 1: Clone atau unduh repositori**

```bash
git clone <url-repositori>
cd todolist-app
```

**Langkah 2: Buka file di browser**

Buka file `index.html` langsung di browser:

```
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

Atau gunakan ekstensi Live Server di VS Code / Kiro IDE untuk menjalankan dengan server lokal.

---

## Struktur Folder

```
todolist-app/
├── index.html    # Struktur markup halaman utama
├── style.css     # Seluruh gaya tampilan dan desain responsif
└── app.js        # Logika aplikasi, manajemen state, dan event handler
```

---

## Teknologi yang Digunakan

| Teknologi      | Keterangan                                      |
|----------------|-------------------------------------------------|
| HTML5          | Struktur semantik halaman                       |
| CSS3           | Styling, animasi transisi, dan layout responsif |
| JavaScript ES6 | Logika aplikasi dan manipulasi DOM              |
| localStorage   | Persistensi data di sisi klien (browser)        |
