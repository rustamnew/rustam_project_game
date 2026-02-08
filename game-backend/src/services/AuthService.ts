import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { UserModel } from '../models/User';
import { User } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'game-project-secret-2026';
const SALT_ROUNDS = 12;

export class AuthService {
    private users = new Map<string, UserModel>(); // login → user

    // Регистрация
    async register(login: string, password: string, name: string): Promise<{ user: User; token: string } | null> {
        if (this.users.has(login)) return null; // уже существует

        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
        const user = new UserModel(login, passwordHash, name);
        this.users.set(login, user);

        console.log(this.users)
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' });
        return { user, token };
    }

    // Вход
    async login(login: string, password: string): Promise<{ user: User; token: string } | null> {
        const user = this.users.get(login);
        if (!user) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' });
        return { user, token };
    }

    // Валидация токена
    verifyToken(token: string): string | null {
        try {
            const payload = jwt.verify(token, JWT_SECRET) as { userId: string };
            return payload.userId;
        } catch {
            return null;
        }
    }

    // Получить пользователя по ID
    getUserById(id: string): User | undefined {
        for (const user of this.users.values()) {
            if (user.id === id) return user;
        }
        return undefined;
    }

    // Список (для отладки)
    getAllUsers(): User[] {
        console.log(this.users)
        return Array.from(this.users.values());
    }
}