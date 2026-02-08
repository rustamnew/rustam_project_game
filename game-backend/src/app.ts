import express from 'express';
import authRoutes from './routes/auth.routes';
import profileRoutes from './routes/profile.routes';

export const app = express();

app.use(express.json());

// Маршруты
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);

// Health
app.get('/health', (_, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});