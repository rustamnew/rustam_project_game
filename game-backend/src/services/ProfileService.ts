import { AuthService } from './AuthService';
import { User } from '../types';

export class ProfileService {
    constructor(private authService: AuthService) { }

    async updateProfile(userId: string, updates: Partial<User>): Promise<User | null> {
        const user = this.authService.getUserById(userId);
        if (!user) return null;

        // Разрешённые поля для обновления
        const allowed = ['name', 'avatar', 'gender', 'birthday', 'settings'];
        for (const key of Object.keys(updates)) {
            if (allowed.includes(key)) {
                (user as any)[key] = (updates as any)[key];
            }
        }

        return user;
    }

    getProfile(userId: string): User | null {
        return this.authService.getUserById(userId) || null;
    }
}