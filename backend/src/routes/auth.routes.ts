// Tahap 2: Routing REST API
import { Router } from 'express';
import { register, login, getProfile } from '../controllers/auth.controller';
import { validate } from '../middlewares/validation.middleware';
import { registerSchema, loginSchema } from '../utils/validationSchemas';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

// Route Public
router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

// Route Protected (Tahap 4)
router.get('/profile', requireAuth, getProfile);

export default router;
