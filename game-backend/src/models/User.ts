import { v4 as uuidv4 } from 'uuid';
import { User } from '../types';

export class UserModel implements User {
    id: string = uuidv4();
    login: string;
    passwordHash: string;
    name: string;
    avatar?: string;
    gender?: 'male' | 'female' | 'other';
    birthday?: string;
    createdAt: Date = new Date();
    settings = {
        soundEnabled: true,
        vibrationEnabled: true,
        lang: 'ru' as const,
    };

    constructor(login: string, passwordHash: string, name: string) {
        this.login = login;
        this.passwordHash = passwordHash;
        this.name = name;
    }
}