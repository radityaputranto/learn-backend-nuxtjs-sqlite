// Tahap 4: Authentication & Authorization (Protected Route)
import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

// Menambahkan interface userId ke dalam object Request milik Express
export interface AuthRequest extends Request {
  userId?: string;
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  // Mengambil token dari header "Authorization: Bearer <token>"
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak. Token tidak ditemukan.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verifikasi token
    const decoded = verifyToken(token) as { id: string };
    req.userId = decoded.id; // Simpan userId ke request agar bisa dipakai di controller
    next(); // Lanjut ke controller
  } catch (error) {
    return res.status(403).json({ message: 'Token tidak valid atau sudah kedaluwarsa.' });
  }
};
