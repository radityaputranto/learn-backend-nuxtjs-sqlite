import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'express-async-errors'; // Untuk handle async error di Express
import authRoutes from './routes/auth.routes';
import taskRoutes from './routes/task.routes';

const app = express();

// Tahap 2: Middleware Dasar & Tahap 4: Security Dasar
app.use(helmet()); // Mengamankan header HTTP (Security)
app.use(cors()); // Mengizinkan request dari origin berbeda (Frontend Nuxt)
app.use(express.json()); // Parsing JSON body (Membaca Request Body)

// Tahap 2: Routing REST API
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Tahap 2 & 6: Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Terjadi kesalahan pada server (Internal Server Error)',
  });
});

export default app;
