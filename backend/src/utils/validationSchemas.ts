// Tahap 6: Validasi, Testing, dan Dokumentasi (Zod)
import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

export const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

export const taskSchema = z.object({
  title: z.string().min(1, 'Judul task tidak boleh kosong'),
  description: z.string().optional(),
  isCompleted: z.boolean().optional(),
});
