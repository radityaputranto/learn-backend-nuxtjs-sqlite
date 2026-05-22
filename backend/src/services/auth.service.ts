// Tahap 7: Layered Architecture (Service Layer)
// Service bertugas untuk menangani Business Logic, berinteraksi langsung dengan Database
import prisma from '../utils/prisma';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt';

export const registerUser = async (data: any) => {
  // Cek apakah email sudah terdaftar
  const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
  if (existingUser) {
    throw { status: 400, message: 'Email sudah digunakan' };
  }

  // Tahap 4: Hash password menggunakan bcrypt
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // Simpan user ke database
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
    },
  });

  return { id: user.id, name: user.name, email: user.email };
};

export const loginUser = async (data: any) => {
  // Cari user berdasarkan email
  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) {
    throw { status: 401, message: 'Email atau password salah' };
  }

  // Tahap 4: Validasi password
  const isPasswordValid = await bcrypt.compare(data.password, user.password);
  if (!isPasswordValid) {
    throw { status: 401, message: 'Email atau password salah' };
  }

  // Generate JWT token
  const token = generateToken(user.id);

  return {
    user: { id: user.id, name: user.name, email: user.email },
    token
  };
};

export const getUserProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, createdAt: true }
  });

  if (!user) throw { status: 404, message: 'User tidak ditemukan' };
  return user;
};
