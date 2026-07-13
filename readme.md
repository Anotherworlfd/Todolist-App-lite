# 📝 Web-Based TodoList App

Aplikasi **TodoList** berbasis web yang ringan, responsif, dan dirancang untuk membantu pengguna mengelola tugas harian mereka dengan mudah. Aplikasi ini dibangun menggunakan teknologi web dasar (HTML, CSS, dan JavaScript) dengan fokus pada kesederhanaan antarmuka (*user interface*) dan pengalaman pengguna (*user experience*) yang interaktif.

Aplikasi ini sudah di-deploy dan dapat diakses langsung secara online (bisa dibuka melalui browser laptop maupun HP).

🔗 **Live Demo:** [https://todolist-app-lite.vercel.app](https://todolist-app-lite.vercel.app)

---

## ✨ Fitur Utama

- **➕ Tambah Tugas Baru:** Pengguna dapat dengan mudah memasukkan daftar tugas baru melalui kolom input interaktif.
- **⚠️ Pesan Peringatan (Warning Message):** Dilengkapi dengan validasi input yang aman dan ramah pengguna untuk mencegah input kosong.
- **🔍 Sistem Filter Tugas:** Memudahkan pengguna memilah daftar tugas berdasarkan 3 kategori:
  - `Semua`: Menampilkan seluruh tugas.
  - `Aktif`: Menampilkan tugas yang belum dikerjakan.
  - `Selesai`: Menampilkan tugas yang sudah dirampungkan.
- **📊 Penghitung Tugas (Todo Counter):** Indikator *real-time* di bagian bawah yang menunjukkan jumlah tugas aktif yang tersisa.
- **🧹 Pembersih Tugas Massal:** Tombol khusus untuk menghapus semua tugas yang sudah berstatus 'Selesai' sekaligus hanya dengan satu klik.
- **📭 Tampilan Status Kosong (Empty State):** Pesan ramah yang muncul otomatis jika belum ada tugas yang dimasukkan.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5:** Sebagai struktur utama halaman aplikasi yang semantik dan mendukung aksesibilitas (`aria-live` & `role`).
- **CSS3 (`style.css`):** Digunakan untuk mendesain antarmuka agar terlihat modern, bersih, dan nyaman di mata pengguna.
- **JavaScript Vanilla (`app.js`):** Mengatur seluruh logika aplikasi, mulai dari manipulasi DOM, manajemen filter, hingga kalkulasi jumlah tugas secara dinamis.

---

## 🚀 Cara Menjalankan Project Secara Lokal

Jika Anda ingin mencoba atau mengembangkan project ini di komputer Anda sendiri:

1. Clone repositori ini ke komputer Anda:
   ```bash
   git clone git@github.com:Anotherworldfd/Todolist-App-lite.git
