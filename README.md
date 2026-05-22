# Backend Developer Roadmap Project

Proyek ini adalah implementasi praktis dari **Roadmap Backend Developer**, dirancang khusus untuk frontend developer yang ingin mempelajari dan melakukan transisi menjadi full stack developer.

Aplikasi yang dibangun adalah sistem **Task & Note Management** sederhana yang mencakup fungsionalitas registrasi, otentikasi (JWT), dan operasi CRUD (Create, Read, Update, Delete) penuh.

## 🛠️ Tech Stack yang Digunakan

Proyek ini menggunakan stack modern dengan bahasa pemrograman **TypeScript** baik di sisi frontend maupun backend, agar transisi dari frontend developer menjadi lebih mudah.

### Backend (Node.js)
- **Node.js** & **Express.js**: Web server framework.
- **TypeScript**: Typed superset untuk JavaScript.
- **Prisma ORM**: Modern database access toolkit.
- **SQLite**: Relational database (file-based) untuk kemudahan development lokal tanpa setup server.
- **Zod**: Validasi data input.
- **JSON Web Token (JWT) & bcryptjs**: Otentikasi dan hashing password.
- **Helmet & CORS**: Standar keamanan dasar.

### Frontend (Vue.js)
- **Nuxt 3**: Vue framework untuk frontend, integrasi API, dan routing otomatis.
- **Tailwind CSS**: Utility-first CSS framework untuk mendesain UI secara cepat dan konsisten.

## 📋 Persyaratan Sistem (Requirements)

Sebelum dapat menjalankan proyek ini, pastikan komputer Anda telah memenuhi persyaratan berikut:
- **Node.js** (Disarankan versi LTS, v18.x atau yang lebih baru).
- **npm** (Node Package Manager) yang ter-install bersamaan dengan Node.js.
- Editor kode (Contoh: **Visual Studio Code**).

## 🚀 Cara Menjalankan Aplikasi

Aplikasi terbagi dalam dua sub-folder: `backend/` dan `frontend/`. Keduanya harus dijalankan secara paralel (di dua terminal berbeda).

Silakan baca selengkapnya mengenai dokumentasi langkah demi langkah di folder `/docs`:
- [Panduan Setup & Cara Kerja](docs/setup-and-workflow.md)
- [Penjelasan Tiap Tahap Roadmap](docs/roadmap-stages.md)
- [Walkthrough Aplikasi](docs/walkthrough.md)
