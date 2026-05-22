// Tahap 3: Database & ORM
// Inisialisasi Prisma Client untuk digunakan di seluruh aplikasi (Singleton pattern)
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
