import { Router } from 'express';
import { AuthService } from '../services/AuthService';

const router = Router();
const authService = new AuthService();

router.post('/register', async (req, res) => {
    const { login, password, name } = req.body;
    if (!login || !password || !name) {
        return res.status(400).json({ error: 'login, password, name required' });
    }

    const result = await authService.register(login, password, name);
    if (!result) {
        return res.status(409).json({ error: 'User already exists' });
    }

    res.status(201).json({
        user: { id: result.user.id, login: result.user.login, name: result.user.name },
        token: result.token
    });
});

router.post('/login', async (req, res) => {
    const { login, password } = req.body;
    if (!login || !password) {
        return res.status(400).json({ error: 'login and password required' });
    }

    const result = await authService.login(login, password);
    if (!result) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({
        user: { id: result.user.id, login: result.user.login, name: result.user.name },
        token: result.token
    });
});

export default router;