export type PlayerId = string;
export type DuelId = string;

export interface Player {
    id: PlayerId;
    socketId: string;
    joinedAt: Date;
    latency: number; // ms (можно измерить через ping-pong)
    name?: string;
}

export enum DuelState {
    WAITING = 'waiting',
    COUNTDOWN = 'countdown',
    ACTIVE = 'active',
    FINISHED = 'finished'
}

export interface Duel {
    id: DuelId;
    players: Player[];
    state: DuelState;
    createdAt: Date;
    countdownStart?: Date;
    signalTime?: number; // server-side timestamp (Date.now())
    winner?: PlayerId;
    result?: {
        players: Array<{
            id: PlayerId;
            reaction: number | null; // ms
        }>;
        winner: PlayerId | 'draw' | 'cheat';
    };
}

export interface User {
    id: string;
    login: string;          // email или телефон
    passwordHash: string;   // bcrypt
    name: string;
    avatar?: string;        // base64 или URL
    gender?: 'male' | 'female' | 'other';
    birthday?: string;      // ISO 8601, например "2000-05-16"
    createdAt: Date;
    settings: {
        soundEnabled: boolean;
        vibrationEnabled: boolean;
        lang: 'ru' | 'en';
    };
}

export interface AuthPayload {
    userId: string;
    iat: number;
}

// Для сокетов: расширяем данные
declare global {
    namespace SocketIO {
        interface Socket {
            data: {
                player?: Player;
                duelId?: string;
                user?: User;          // ← добавлено
            };
        }
    }
}