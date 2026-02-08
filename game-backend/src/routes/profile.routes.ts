import { Router } from 'express';
import { ProfileService } from '../services/ProfileService';
import { authMiddleware } from '../middleware/auth.middleware';

import { AuthService } from '../services/AuthService';

const router = Router();
const authService = new AuthService();
const profileService = new ProfileService(authService);

router.get('/me', authMiddleware, (req, res) => {
    const user = (req as any).user;
    res.json({
        id: user.id,
        login: user.login,
        name: user.name,
        avatar: user.avatar,
        gender: user.gender,
        birthday: user.birthday,
        createdAt: user.createdAt,
        settings: user.settings
    });
});

router.patch('/me', authMiddleware, async (req, res) => {
    const user = (req as any).user;
    const updates = req.body;

    const updated = await profileService.updateProfile(user.id, updates);
    if (!updated) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.json({
        id: updated.id,
        name: updated.name,
        avatar: updated.avatar,
        gender: updated.gender,
        birthday: updated.birthday,
        settings: updated.settings
    });
});

export default router;