// Tahap 7: Layered Architecture (Controller Layer)
// Controller bertugas untuk menerima request dari client dan mengirim response, lalu mendelegasikan proses ke Service
import { Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { AuthRequest } from '../middlewares/auth.middleware';

export const register = async (req: Request, res: Response) => {
  const result = await authService.registerUser(req.body);
  res.status(201).json({
    message: 'User berhasil didaftarkan',
    data: result
  });
};

export const login = async (req: Request, res: Response) => {
  const result = await authService.loginUser(req.body);
  res.status(200).json({
    message: 'Login berhasil',
    data: result
  });
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  // req.userId didapat dari middleware requireAuth
  const result = await authService.getUserProfile(req.userId!);
  res.status(200).json({
    message: 'Profile user',
    data: result
  });
};
