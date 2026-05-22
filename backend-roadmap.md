# Roadmap Backend untuk Frontend Developer

## Tujuan Utama
- Menjadi **full stack developer**
- Memahami backend dari dasar hingga intermediate
- Mampu membuat API untuk aplikasi frontend
- Mampu deploy aplikasi full stack sederhana

## Fondasi Backend

### Cara Kerja Web
- Client dan server
- Request dan response
- DNS, domain, hosting
- HTTP dan HTTPS
- Browser, API, dan server

### HTTP Dasar
- Method: GET, POST, PUT, PATCH, DELETE
- Status code: 200, 201, 400, 401, 403, 404, 500
- Header dan body
- Query params
- Path params
- Cookies

### Konsep Backend
- Server-side logic
- Routing
- Middleware
- Controller
- Service
- Repository
- Environment variables

## Pilihan Stack

### Rekomendasi untuk Frontend Developer
- **Node.js**
- **TypeScript**
- Express.js untuk awal
- NestJS untuk tahap intermediate
- PostgreSQL sebagai database utama
- Prisma sebagai ORM

### Alasan Memilih Node.js
- Masih memakai JavaScript/TypeScript
- Transisi lebih mudah dari frontend
- Cocok untuk REST API
- Ekosistem besar
- Banyak dipakai untuk full stack

### Alternatif Stack
- Python + FastAPI
- Go
- Java + Spring Boot
- PHP + Laravel
- C# + ASP.NET Core

## Tahap 1: Dasar Node.js

### Dasar Runtime
- Apa itu Node.js
- Menjalankan file JavaScript di server
- npm dan package.json
- CommonJS vs ES Modules
- Script npm

### Modul Penting
- fs
- path
- http
- crypto
- process
- dotenv

### Asynchronous JavaScript
- Callback
- Promise
- async/await
- Event loop
- Error handling async

### Mini Project
- CLI sederhana
- Server HTTP tanpa framework
- Membaca dan menulis file JSON
- Endpoint sederhana dengan Node.js murni

## Tahap 2: REST API dengan Express.js

### Dasar Express
- Membuat server Express
- Routing dasar
- Request dan response
- Middleware
- Error handler
- Static files

### Struktur Project
- src/
- routes/
- controllers/
- services/
- repositories/
- middlewares/
- utils/
- config/

### REST API Design
- Resource-based routes
- Naming endpoint yang konsisten
- Pagination
- Filtering
- Sorting
- Request validation
- Response format standar

### Mini Project
- Todo API
- Notes API
- Product API
- User management API sederhana

## Tahap 3: Database

### Konsep Database
- Table
- Row dan column
- Primary key
- Foreign key
- Index
- Relationship
- Migration

### SQL Dasar
- SELECT
- INSERT
- UPDATE
- DELETE
- WHERE
- JOIN
- ORDER BY
- LIMIT dan OFFSET

### PostgreSQL
- Membuat database
- Membuat table
- Relasi one-to-many
- Relasi many-to-many
- Constraint
- Transaction dasar

### ORM dengan Prisma
- Schema Prisma
- Model
- Migration
- Prisma Client
- CRUD
- Relation query
- Seeding data

### Mini Project
- Blog API
- Category dan post
- User dan profile
- Product dan order sederhana

## Tahap 4: Authentication & Authorization

### Authentication
- Register
- Login
- Password hashing
- Session vs token
- JWT
- Refresh token

### Authorization
- Role-based access
- User biasa
- Admin
- Protected route
- Ownership check

### Security Dasar
- Hash password dengan bcrypt
- Validasi input
- Rate limiting
- CORS
- Helmet
- Environment variables
- Jangan simpan secret di Git

### Mini Project
- Auth API
- Login dan register
- Protected profile endpoint
- Admin-only endpoint

## Tahap 5: Integrasi Frontend dan Backend

### Konsumsi API
- Fetch API
- Axios
- Loading state
- Error state
- Empty state
- Retry sederhana

### Auth di Frontend
- Simpan token dengan aman
- Cookie httpOnly
- Protected route
- Auto logout
- Refresh token flow

### Full Stack Flow
- Frontend form
- Validasi client-side
- Validasi server-side
- Simpan ke database
- Tampilkan hasil ke UI

### Mini Project
- Dashboard sederhana
- CRUD data dari frontend
- Login dan role admin
- Upload data ke backend

## Tahap 6: Validasi, Testing, dan Dokumentasi

### Validasi Data
- Zod
- Joi
- class-validator
- Schema validation
- Error message konsisten

### Testing
- Unit test
- Integration test
- API test
- Mocking
- Test database

### Tools Testing
- Jest
- Vitest
- Supertest
- Postman
- Insomnia

### Dokumentasi API
- README
- OpenAPI
- Swagger
- Contoh request
- Contoh response
- Error response

## Tahap 7: Backend Intermediate

### Arsitektur
- Layered architecture
- Separation of concerns
- Dependency injection dasar
- Modular structure
- Clean code backend

### Advanced API
- Pagination cursor
- File upload
- Image upload
- Background job dasar
- Email sending
- Webhook

### Caching
- Konsep cache
- Redis dasar
- Cache invalidation
- Rate limiting dengan Redis

### Realtime
- WebSocket
- Socket.IO
- Chat sederhana
- Notification sederhana

## Tahap 8: Deployment

### Dasar Deployment
- Build project
- Environment production
- Logging
- Error monitoring
- Process manager

### Platform Deploy
- Render
- Railway
- Fly.io
- VPS
- Docker
- Cloud provider

### Database Production
- Managed PostgreSQL
- Backup database
- Migration production
- Connection pooling

### CI/CD Dasar
- GitHub Actions
- Lint
- Test
- Build
- Deploy otomatis

## Tahap 9: Docker dan DevOps Dasar

### Docker Dasar
- Image
- Container
- Dockerfile
- Docker Compose
- Volume
- Network

### Docker untuk Backend
- App container
- PostgreSQL container
- Redis container
- Environment variables
- Local development setup

### Observability Dasar
- Logging
- Health check
- Error tracking
- Metrics dasar

## Project Portfolio

### Project Pemula
- Todo API
- Notes API
- Expense tracker API
- Contact manager API

### Project Menengah
- Blog platform
- E-commerce sederhana
- Booking system
- Learning management API
- Inventory management

### Project Full Stack
- Admin dashboard
- SaaS sederhana
- Marketplace mini
- Realtime chat app
- Personal finance app

## Urutan Belajar 12 Minggu

### Minggu 1-2
- HTTP dasar
- Node.js dasar
- npm
- Server HTTP sederhana
- Async JavaScript

### Minggu 3-4
- Express.js
- Routing
- Middleware
- REST API
- Error handling

### Minggu 5-6
- PostgreSQL
- SQL dasar
- Prisma
- Relasi database
- Migration

### Minggu 7-8
- Authentication
- Authorization
- JWT
- Password hashing
- Protected route

### Minggu 9-10
- Integrasi frontend
- CRUD full stack
- Validasi
- Testing dasar
- Dokumentasi API

### Minggu 11-12
- Deployment
- Docker dasar
- Logging
- Final project
- Refactor project

## Checklist Kompetensi

### Level Dasar
- Bisa membuat server Node.js
- Bisa membuat REST API
- Bisa membaca request body
- Bisa membuat routing
- Bisa handle error sederhana

### Level Junior Backend
- Bisa desain database sederhana
- Bisa CRUD dengan PostgreSQL
- Bisa memakai ORM
- Bisa membuat auth
- Bisa membuat protected route

### Level Intermediate
- Bisa struktur project rapi
- Bisa testing API
- Bisa deploy backend
- Bisa membuat dokumentasi API
- Bisa integrasi frontend-backend

### Siap Full Stack
- Bisa membuat fitur end-to-end
- Bisa debug dari frontend ke backend
- Bisa mengelola database
- Bisa deploy aplikasi
- Bisa menjaga security dasar

## Sumber Belajar

### Dokumentasi Resmi
- MDN HTTP
- Node.js Learn
- Express.js Guide
- PostgreSQL Documentation
- Prisma Documentation
- TypeScript Handbook

### Tools Wajib
- VS Code
- Git dan GitHub
- Postman atau Insomnia
- Docker Desktop
- PostgreSQL
- TablePlus atau DBeaver

### Kebiasaan Belajar
- Bangun project kecil
- Tulis README
- Commit rutin
- Refactor setelah fitur jalan
- Dokumentasikan endpoint
- Deploy setiap project penting