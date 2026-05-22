// Tahap 2: REST API (Resource-based routes)
import { Router } from 'express';
import * as taskController from '../controllers/task.controller';
import { requireAuth } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import { taskSchema } from '../utils/validationSchemas';

const router = Router();

// Semua endpoint Task membutuhkan otentikasi (Tahap 4: Protected route)
router.use(requireAuth);

router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTask);
router.post('/', validate(taskSchema), taskController.createTask);
router.put('/:id', validate(taskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
