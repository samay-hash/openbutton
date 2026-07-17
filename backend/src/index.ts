import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './config/db';
import { authMiddleware } from './middleware/auth';
import { authLimiter, apiLimiter } from './middleware/rateLimiter';
import authRouter from './routes/auth';
import componentsRouter from './routes/components';
import paymentsRouter from './routes/payments';
import adminRouter from './routes/admin';

connectDB();

const app = express();
const port = process.env.PORT || 4000;

// Security Middlewares
app.use(helmet());
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'https://openbutton.vercel.app', 
    process.env.FRONTEND_URL || ''
  ].filter(Boolean),
  credentials: true,
}));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Auth Routes (public)
app.use('/api/auth', authLimiter, authRouter);

// Protected API Routes (require auth)
app.use('/api/components', authMiddleware, apiLimiter, componentsRouter);
app.use('/api/payments', authMiddleware, apiLimiter, paymentsRouter);

// Admin Routes (protected by x-admin-secret header, NOT public JWT)
app.use('/api/admin', adminRouter);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`🚀 Backend running on http://localhost:${port}`);
});
