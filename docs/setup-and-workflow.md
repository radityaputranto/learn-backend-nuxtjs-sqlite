# Setup dan Cara Kerja Aplikasi

Dokumen ini menjelaskan langkah-langkah untuk melakukan *setup* aplikasi dari awal, serta alur kerja (*workflow*) yang terjadi di dalam aplikasi ini, mulai dari saat pengguna menekan tombol di frontend hingga data tersimpan di backend.

## ⚙️ Panduan Setup (Instalasi)

Karena aplikasi terbagi dua (frontend dan backend), instalasi juga dilakukan dua kali.

### 1. Setup Backend
Buka terminal dan arahkan ke direktori backend:
```bash
cd c:\learn\learn-backend\backend
```

Jalankan perintah berikut:
1. `npm install` -> Mengunduh semua *dependencies* backend (Express, Prisma, Zod, dll).
2. `npx prisma db push` -> Membuat file database SQLite (`dev.db`) dan membuat tabel-tabelnya berdasarkan schema `schema.prisma`.
3. `npm run dev` -> Menjalankan server backend. Backend akan aktif di `http://localhost:3001`.

### 2. Setup Frontend
Buka tab terminal baru (biarkan terminal backend tetap berjalan) dan arahkan ke direktori frontend:
```bash
cd c:\learn\learn-backend\frontend
```

Jalankan perintah berikut:
1. `npm install` -> Mengunduh semua *dependencies* frontend (Nuxt, Tailwind, dll).
2. `npm run dev` -> Menjalankan server frontend. Nuxt akan aktif di `http://localhost:3000`.

---

## 🔄 Cara Kerja Aplikasi (Workflow)

Aplikasi ini menggunakan pola komunikasi **Client-Server** dengan protokol HTTP(s) berformat **REST API**.

### 1. Alur Otentikasi (Login)
1. **Frontend**: Pengguna memasukkan email dan password di halaman login (`/pages/login.vue`), lalu form dikirim (`POST /api/auth/login`) menggunakan `$fetch`.
2. **Backend (Route & Controller)**: Request diterima di `routes/auth.routes.ts`, lalu divalidasi oleh Zod middleware. Jika valid, diteruskan ke `auth.controller.ts`.
3. **Backend (Service & DB)**: Di `auth.service.ts`, backend mencari user di database (SQLite via Prisma). Jika ada, dicocokkan *password*-nya menggunakan `bcrypt`.
4. **Backend (Response)**: Jika cocok, backend membuat token **JWT** (JSON Web Token) dan mengirimkannya kembali ke frontend.
5. **Frontend (Composable)**: `useAuth.ts` menerima token JWT, lalu menyimpannya secara aman di *cookie* browser.

### 2. Alur Hak Akses (*Protected Route*)
- Setelah login, setiap kali frontend memanggil API (misalnya: mengambil daftar tugas `GET /api/tasks`), frontend akan menyisipkan token JWT di bagian Header Request: `Authorization: Bearer <token_jwt>`.
- Di Backend, **`auth.middleware.ts`** akan memotong request ini, membaca token, memverifikasinya. Jika token valid, ia akan mengizinkan request masuk ke Controller. Jika tidak valid/kadaluwarsa, ia memblokir dan mengembalikan `401 Unauthorized`.

### 3. Alur Layered Architecture (CRUD Task)
1. Frontend memanggil `POST /api/tasks` dengan data `{ title: "Belajar Backend" }`.
2. Router `task.routes.ts` mengarahkan ke Controller.
3. Controller memanggil Service `task.service.ts` dan mem-passing ID user dan data *title*.
4. Service `task.service.ts` mengeksekusi `prisma.task.create(...)` untuk memasukkan data ke SQLite.
5. Service mengembalikan hasil, Controller memformatnya jadi JSON, dan Frontend menampilkannya!
