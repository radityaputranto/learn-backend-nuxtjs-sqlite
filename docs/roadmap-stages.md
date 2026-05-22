# Penjelasan Tiap Tahap Roadmap di Proyek Ini

Proyek *Task & Note Management* ini dibuat berdasarkan **Roadmap Backend Developer** (dari Tahap 1 hingga 7) agar Frontend Developer bisa belajar konsep backend satu demi satu di dalam aplikasi yang nyata.

Berikut adalah rincian penerapan setiap tahap di dalam struktur *codebase* kita.

## Tahap 1: Dasar Node.js
**Fokus Utama:** Berpindah dari JS/TS untuk antarmuka pengguna, menuju JS/TS yang berjalan di lingkungan sistem operasi / server.

**Penerapan di Kode:**
- `package.json` di folder `backend/`: Digunakan untuk mengatur dependensi server (Express, Prisma, dsb).
- `src/server.ts`: Ini adalah titik masuk (*entry point*) aplikasi. Skrip ini dijalankan langsung oleh Node.js (via `tsx`) untuk mendengarkan (*listen*) request di *Port* 3001.

## Tahap 2: REST API dengan Express.js
**Fokus Utama:** Membangun *endpoint* standar yang dapat dikonsumsi oleh aplikasi klien, seperti `GET /tasks` untuk mengambil data, atau `POST /tasks` untuk menyimpan data.

**Penerapan di Kode:**
- `src/app.ts`: Inisialisasi utama web-server Express, pemasangan middleware, dan routing global.
- `src/routes/`: Berisi pemetaan URL ke fungsi-fungsi tertentu (Router).
- `src/controllers/`: Fungsi yang bertugas menerima parameter request dari router, memanggil fungsi logika database, dan mengembalikan response JSON ke klien.

## Tahap 3: Database & ORM
**Fokus Utama:** Konsep penyimpan data persisten. Kita menghindari menulis SQL manual secara mentah untuk tahap menengah ini, melainkan memanfaatkan ORM (Object-Relational Mapping).

**Penerapan di Kode:**
- `prisma/schema.prisma`: Ini adalah *blueprint* database kita. Di sinilah kita mendefinisikan tabel `User` dan tabel `Task`, sekaligus membuat relasi *Foreign Key* (Task dimiliki oleh User).
- *Database SQLite*: Dihasilkan ketika kita menjalankan `npx prisma db push`, database ini (`dev.db`) merepresentasikan tahapan ini.
- `src/utils/prisma.ts`: Kode inisiasi untuk `PrismaClient` yang nantinya digunakan oleh Service untuk menjalankan `prisma.task.findMany()` atau `prisma.user.create()`.

## Tahap 4: Authentication & Authorization
**Fokus Utama:** Keamanan pengguna. Registrasi yang aman (password di-hash) dan pembatasan akses berdasarkan siapa yang login.

**Penerapan di Kode:**
- `src/services/auth.service.ts`: Penggunaan library `bcryptjs` untuk menyandikan (hashing) password.
- `src/utils/jwt.ts`: Penggunaan library `jsonwebtoken` untuk membungkus ID user menjadi *token* digital saat user berhasil login.
- `src/middlewares/auth.middleware.ts`: Pos penjaga! Jika Frontend mencoba menembak API rahasia (seperti daftar tugas milik A), middleware ini akan mencegah akses jika Header HTTP tidak mengandung token JWT yang valid.

## Tahap 5: Integrasi Frontend & Backend
**Fokus Utama:** Bagaimana *Frontend* berbicara dengan *Backend*, menangani *loading state*, dan *error*.

**Penerapan di Kode:**
- Frontend dibangun dengan **Nuxt 3** dan dipisahkan dari backend.
- `frontend/composables/useAuth.ts`: State management sederhana ala Vue/Nuxt. Mengamankan token JWT ke dalam *Cookie* agar tidak hilang saat browser di-refresh.
- `frontend/pages/dashboard.vue`: Memanggil `await $fetch()` ke alamat `http://localhost:3001/api/...` secara *asynchronous* ketika tombol ditekan, dan menampilkan animasinya.

## Tahap 6: Validasi, Testing, & Dokumentasi
**Fokus Utama:** Mencegah aplikasi menjadi *error* hanya karena *User* memasukkan data yang jelek (misalnya: mendaftar tanpa password).

**Penerapan di Kode:**
- `src/utils/validationSchemas.ts`: Didefinisikan menggunakan library `Zod`. Misalnya memastikan panjang password minimal 6 karakter.
- `src/middlewares/validation.middleware.ts`: Pos penjaga input. Secara otomatis akan menolak request klien dan mengembalikan pesan "Validasi Gagal" jika input tidak sesuai dengan definisi Zod di atas.
- (Dokumentasi: file `.md` yang sedang Anda baca ini).

## Tahap 7: Backend Intermediate (Layered Architecture)
**Fokus Utama:** Kode backend yang tidak ditulis berantakan dalam satu file raksasa `server.js`.

**Penerapan di Kode:**
Struktur folder membagi tugas dengan jelas (Separation of Concerns):
1. Request tiba di Express (`app.ts`).
2. Diteruskan ke **Router** (`routes/`) sesuai alamat URL.
3. Dicegat oleh **Middleware** (`middlewares/`) untuk validasi / otentikasi.
4. Diberikan ke **Controller** (`controllers/`) untuk mengatur Response.
5. Diproses secara logika / database oleh **Service** (`services/`).
