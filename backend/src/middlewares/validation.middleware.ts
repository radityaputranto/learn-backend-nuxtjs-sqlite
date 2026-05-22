// Tahap 6: Validasi, Testing, dan Dokumentasi (Validasi Input)
import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

// Middleware pembuat middleware (Higher-Order Function) untuk validasi body request
export const validate = (schema: AnyZodObject) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Parse request body menggunakan Zod Schema
      schema.parse(req.body);
      next(); // Jika sukses, lanjut ke controller
    } catch (error) {
      if (error instanceof ZodError) {
        // Jika gagal validasi, kirim response 400 Bad Request
        return res.status(400).json({
          message: 'Validasi Gagal',
          errors: error.errors.map(e => ({ path: e.path.join('.'), message: e.message }))
        });
      }
      next(error);
    }
  };
};
