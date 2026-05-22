// Tahap 3: Database & ORM (CRUD Prisma)
import prisma from '../utils/prisma';

export const getTasks = async (userId: string) => {
  return await prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  });
};

export const getTaskById = async (userId: string, taskId: string) => {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId }
  });
  
  if (!task) throw { status: 404, message: 'Task tidak ditemukan' };
  return task;
};

export const createTask = async (userId: string, data: { title: string; description?: string }) => {
  return await prisma.task.create({
    data: {
      ...data,
      userId
    }
  });
};

export const updateTask = async (userId: string, taskId: string, data: { title?: string; description?: string; isCompleted?: boolean }) => {
  // Pastikan task milik user tersebut
  await getTaskById(userId, taskId);

  return await prisma.task.update({
    where: { id: taskId },
    data
  });
};

export const deleteTask = async (userId: string, taskId: string) => {
  await getTaskById(userId, taskId);

  await prisma.task.delete({
    where: { id: taskId }
  });
  return { message: 'Task berhasil dihapus' };
};
