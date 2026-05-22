// Tahap 2: REST API dengan Express.js (Controller)
import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import * as taskService from '../services/task.service';

export const getTasks = async (req: AuthRequest, res: Response) => {
  const tasks = await taskService.getTasks(req.userId!);
  res.status(200).json({ data: tasks });
};

export const getTask = async (req: AuthRequest, res: Response) => {
  const task = await taskService.getTaskById(req.userId!, req.params.id);
  res.status(200).json({ data: task });
};

export const createTask = async (req: AuthRequest, res: Response) => {
  const newTask = await taskService.createTask(req.userId!, req.body);
  res.status(201).json({ message: 'Task berhasil dibuat', data: newTask });
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const updatedTask = await taskService.updateTask(req.userId!, req.params.id, req.body);
  res.status(200).json({ message: 'Task berhasil diupdate', data: updatedTask });
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  await taskService.deleteTask(req.userId!, req.params.id);
  res.status(200).json({ message: 'Task berhasil dihapus' });
};
