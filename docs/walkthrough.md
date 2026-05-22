# Walkthrough: Full Stack Task Management App

Aplikasi ini merupakan implementasi langsung dari **Roadmap Backend Developer**, mencakup pembelajaran dari Tahap 1 hingga Tahap 7, digabungkan dengan Frontend modern menggunakan **Nuxt 3** dan **TailwindCSS**.

## 🚀 Cara Menjalankan Aplikasi

Aplikasi terbagi menjadi dua bagian: Backend dan Frontend. Anda perlu menjalankan keduanya secara bersamaan di dua terminal terpisah.

### 1. Menjalankan Backend (Port 3001)

Buka terminal baru dan jalankan:
```bash
cd c:\learn\learn-backend\backend
npm run dev
```
*Backend akan berjalan di `http://localhost:3001`. Database SQLite otomatis digunakan.*

### 2. Menjalankan Frontend (Port 3000)

Buka terminal kedua dan jalankan:
```bash
cd c:\learn\learn-backend\frontend
npm run dev
```
*Frontend akan berjalan di `http://localhost:3000`. Silakan buka di browser Anda.*

---

## 📚 Penjelasan Implementasi Berdasarkan Roadmap

Berikut adalah penjelasan konsep dari Roadmap yang telah diimplementasikan dalam struktur kode aplikasi ini. Silakan buka file-file tersebut untuk melihat penjelasan dalam bentuk komentar bahasa Indonesia di dalam kodenya.

### Tahap 1 & 2: Dasar Node.js & REST API Express
- **[server.ts](../backend/src/server.ts)**: Entry point yang menjalankan HTTP server.
- **[app.ts](../backend/src/app.ts)**: Konfigurasi Express, global middleware (CORS, Helmet), dan Global Error Handler.
- **[task.routes.ts](../backend/src/routes/task.routes.ts)**: Implementasi Resource-based REST API (`GET`, `POST`, `PUT`, `DELETE`).

### Tahap 3: Database & ORM (PostgreSQL diganti SQLite)
- **[schema.prisma](../backend/prisma/schema.prisma)**: Skema tabel database `User` dan `Task` dengan relasi One-to-Many.
- **[task.service.ts](../backend/src/services/task.service.ts)**: Implementasi Query CRUD (Create, Read, Update, Delete) menggunakan Prisma Client.

### Tahap 4: Authentication & Authorization
- **[jwt.ts](../backend/src/utils/jwt.ts)**: Helper untuk generate JSON Web Token (JWT) setelah login.
- **[auth.service.ts](../backend/src/services/auth.service.ts)**: Proses hashing password menggunakan `bcryptjs` dan pengecekan otentikasi.
- **[auth.middleware.ts](../backend/src/middlewares/auth.middleware.ts)**: Memeriksa dan memvalidasi `Bearer Token` di setiap *Protected Route* (Authorization).

### Tahap 5: Integrasi Frontend Backend
- **[useAuth.ts](../frontend/composables/useAuth.ts)**: Composable Nuxt 3 untuk mengelola State User, menyimpan Token di Cookie, dan fungsi Login/Logout.
- **[dashboard.vue](../frontend/pages/dashboard.vue)**: Halaman Frontend (Tailwind CSS) yang memanggil (fetch) REST API backend lengkap dengan Authentication Headers.

### Tahap 6: Validasi Data
- **[validation.middleware.ts](../backend/src/middlewares/validation.middleware.ts)**: Middleware validasi input body request.
- **[validationSchemas.ts](../backend/src/utils/validationSchemas.ts)**: Definisi skema validasi menggunakan modul **Zod**.

### Tahap 7: Layered Architecture
Struktur folder backend sudah dipecah menggunakan prinsip *Separation of Concerns*:
- **Router** (`/routes`): Mengarahkan URL endpoint ke Controller.
- **Controller** (`/controllers`): Mengatur HTTP Request/Response.
- **Service** (`/services`): Menjalankan logika bisnis (Business Logic) dan berinteraksi dengan database.

> [!TIP]
> **Langkah Selanjutnya:** 
> Buka browser di `http://localhost:3000`, buat akun baru (Register), lalu coba fitur Tambah Task, Centang Task (Complete), dan Hapus Task. Semua aksi tersebut akan langsung masuk ke database SQLite di backend Anda!
