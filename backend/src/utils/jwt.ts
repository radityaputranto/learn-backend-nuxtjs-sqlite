// Tahap 4: Authentication & Authorization (JWT)
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'fallback_secret';

// Menghasilkan JWT token saat user login
export const generateToken = (userId: string) => {
  return jwt.sign({ id: userId }, SECRET, {
    expiresIn: '7d', // Token valid selama 7 hari
  });
};

// Verifikasi JWT token
export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET);
};
